/**
 * SVN 冲突标记巡检冒烟测试（状态总览常驻报警用）
 * - 纯逻辑：正文标记行号、读取失败不当作干净、排序与提示文案
 * - 集成：scanRequirementNoteMarkers 只扫配置目录内的 .md、能走 vault 读取与磁盘直读两条通道
 * 运行：node tests/svn-marker-watch-smoke.mjs（经 esbuild 打包后执行，见 package.json test 脚本）
 */
import { build } from "esbuild";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { TFile, FileSystemAdapter } from "./obsidian-stub.mjs";

let passed = 0;
let failed = 0;
function eq(actual, expected, label) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a === e) {
    passed++;
    console.log(`  ✅ ${label}`);
  } else {
    failed++;
    console.error(`  ❌ ${label}\n     期望 ${e}\n     实际 ${a}`);
  }
}
function ok(cond, label) {
  if (cond) {
    passed++;
    console.log(`  ✅ ${label}`);
  } else {
    failed++;
    console.error(`  ❌ ${label}`);
  }
}

const outDir = mkdtempSync(join(tmpdir(), "ai-pm-marker-watch-"));
const stubPath = join(import.meta.dirname, "obsidian-stub.mjs");

// 1) 纯逻辑模块
const pureOut = join(outDir, "svn-marker-watch.mjs");
await build({
  entryPoints: ["src/utils/svnMarkerWatch.ts"],
  bundle: true,
  format: "esm",
  platform: "neutral",
  outfile: pureOut,
  logLevel: "silent",
});
const m = await import(pathToFileURL(pureOut).href);

// 2) repo.ts（带 Obsidian 调用，stub 成 external 以便 fakeApp 构造同一 TFile 实例）
const repoOut = join(outDir, "repo.mjs");
await build({
  entryPoints: ["src/store/repo.ts"],
  bundle: true,
  format: "esm",
  platform: "neutral",
  external: ["node:fs", "node:path", stubPath],
  plugins: [
    {
      name: "obsidian-stub-external",
      setup(b) {
        b.onResolve({ filter: /^obsidian$/ }, () => ({ path: pathToFileURL(stubPath).href, external: true }));
      },
    },
  ],
  outfile: repoOut,
  logLevel: "silent",
});
const repo = await import(pathToFileURL(repoOut).href);

const MARKED = ["# 标题", "<<<<<<< .mine", "本地内容", "=======", "仓库内容", ">>>>>>> .r19094", "## 结尾"].join(
  "\n"
);
const MARKED2 = ["<<<<<<< .mine", "甲", "=======", "乙", ">>>>>>> .r1"].join("\n");
const CLEAN = "# 正常笔记\n\n没有冲突标记\n";

console.log("1. 纯逻辑：正文标记巡检");
const outcome = m.scanConflictMarkerContents([
  { path: "需求笔记/b.md", content: MARKED },
  { path: "需求笔记/a.md", content: CLEAN },
  { path: "需求笔记/c.md", content: null },
  { path: "需求笔记/0.md", content: MARKED2 },
]);
eq(outcome.hits, [
  { path: "需求笔记/0.md", lines: [1, 3, 5] },
  { path: "需求笔记/b.md", lines: [2, 4, 6] },
], "命中按路径码点序排列，行号来自共享正则");
eq(outcome.unreadable, ["需求笔记/c.md"], "读取失败单列，不混入命中");
eq(m.emptyMarkerScanOutcome(), { hits: [], unreadable: [] }, "空结果工厂");
eq(m.scanConflictMarkerContents([{ path: "x.md", content: CLEAN }]).hits, [], "普通正文不误判");

console.log("2. 文案：带路径与行号，超出截断并报总数");
const six = Array.from({ length: 6 }, (_, i) => ({ path: `需求笔记/${i + 1}.md`, lines: [1, 3] }));
const text = m.describeMarkerHits(six, 2);
ok(text.includes("需求笔记/1.md（第 1、3 行）"), "含首个文件的路径与行号");
ok(text.includes("需求笔记/2.md（第 1、3 行）"), "含第二个文件的路径与行号");
ok(!text.includes("需求笔记/3.md"), "超过上限的文件名不展开");
ok(text.includes("等共 6 个文件"), "超出后用总数收尾");
eq(m.describeMarkerHits([]), "", "无命中为空串");

console.log("3. 集成：scanRequirementNoteMarkers 只扫配置目录内的 .md");
const fileStore = {
  "需求笔记/a.md": CLEAN,
  "需求笔记/子目录/b.md": MARKED,
  "需求笔记/坏.md": CLEAN,
  "需求笔记/图片.txt": MARKED,
  "其他目录/c.md": MARKED,
};
const tree = {
  需求笔记: { files: ["需求笔记/a.md", "需求笔记/坏.md", "需求笔记/图片.txt"], folders: ["需求笔记/子目录"] },
  "需求笔记/子目录": { files: ["需求笔记/子目录/b.md"], folders: [] },
  其他目录: { files: ["其他目录/c.md"], folders: [] },
};
let staleMode = false;
let diskMode = false;
const adapter = Object.assign(new FileSystemAdapter(), {
  async list(dir) {
    return tree[dir] ?? { files: [], folders: [] };
  },
  async read(p) {
    if (diskMode && p === "需求笔记/坏.md") throw new Error("ENOENT");
    if (diskMode && p === "需求笔记/a.md") return MARKED; // 磁盘已是带标记版本
    return fileStore[p];
  },
});
const fakeApp = {
  vault: {
    adapter,
    getAbstractFileByPath(p) {
      if (!(p in fileStore)) return null;
      const f = new TFile();
      f.path = p;
      return f;
    },
    async read(f) {
      if (f.path === "需求笔记/坏.md") throw new Error("read failed");
      if (staleMode && f.path === "需求笔记/a.md") return CLEAN;
      return fileStore[f.path];
    },
  },
};

const viaVault = await repo.scanRequirementNoteMarkers(fakeApp, "需求笔记", false);
eq(viaVault.hits, [{ path: "需求笔记/子目录/b.md", lines: [2, 4, 6] }], "只命中子目录里的带标记笔记");
eq(viaVault.unreadable, ["需求笔记/坏.md"], "读取失败的文件单列");
ok(!viaVault.hits.some((h) => h.path.includes("图片.txt")), ".txt 不在巡检范围");
ok(!viaVault.hits.some((h) => h.path.startsWith("其他目录")), "配置目录外的文件不被枚举");
eq((await repo.scanRequirementNoteMarkers(fakeApp, "", false)).hits, [], "目录为空不扫描");

console.log("4. 集成：useDisk=true 直读磁盘，绕过 vault 缓存滞后");
staleMode = true;
diskMode = true;
const viaDisk = await repo.scanRequirementNoteMarkers(fakeApp, "需求笔记/", true);
eq(viaDisk.hits, [
  { path: "需求笔记/a.md", lines: [2, 4, 6] },
  { path: "需求笔记/子目录/b.md", lines: [2, 4, 6] },
], "磁盘直读能看到 vault 缓存里还没有的冲突标记");
eq(viaDisk.unreadable, ["需求笔记/坏.md"], "磁盘与缓存都读不到的文件仍单列");

rmSync(outDir, { recursive: true, force: true });
console.log(`\n结果：${passed} 通过，${failed} 失败`);
if (failed > 0) process.exit(1);
