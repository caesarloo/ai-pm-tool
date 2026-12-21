/**
 * SVN 冲突标记巡检（状态总览报警用；纯逻辑、无 Obsidian 依赖，便于离线冒烟测试）。
 *
 * 背景：冲突标记被上游提交进仓库后，下游 `svn status` 状态位是干净的，`update()` 也不会把它
 * 当作冲突返回。这里按「文件正文行首是否出现冲突标记」独立巡检需求笔记，供状态总览常驻标红。
 * 判据与写回闸门共用 `svnConflictText.ts` 的同一套行首正则，不另立词表。
 */
import { findConflictMarkerLines } from "./svnConflictText";

export interface MarkerScanInput {
  /** 仓库内相对路径（与状态总览卡片一致） */
  path: string;
  /** 文件全文；读取失败为 null（记入 unreadable，不静默当作干净） */
  content: string | null;
}

export interface MarkerHit {
  path: string;
  /** 冲突标记所在行号（1-based） */
  lines: number[];
}

export interface MarkerScanOutcome {
  /** 正文含冲突标记的文件（按路径排序） */
  hits: MarkerHit[];
  /** 读取失败、未能判定的文件（按路径排序） */
  unreadable: string[];
}

export function emptyMarkerScanOutcome(): MarkerScanOutcome {
  return { hits: [], unreadable: [] };
}

/** 对一批「路径 + 文本」做冲突标记巡检；不读文件、不联网、不依赖 Obsidian */
export function scanConflictMarkerContents(inputs: readonly MarkerScanInput[]): MarkerScanOutcome {
  const hits: MarkerHit[] = [];
  const unreadable: string[] = [];
  for (const input of inputs) {
    if (input.content === null) {
      unreadable.push(input.path);
      continue;
    }
    const lines = findConflictMarkerLines(input.content);
    if (lines.length > 0) {
      hits.push({ path: input.path, lines });
    }
  }
  // 用码点序而不是 localeCompare：结果不随运行环境的 ICU/系统区域设置漂移
  const byPath = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);
  hits.sort((a, b) => byPath(a.path, b.path));
  unreadable.sort(byPath);
  return { hits, unreadable };
}

/** 一行式提示文案（Notice 用）：列出前 maxFiles 个文件及标记行号，超出用总数收尾 */
export function describeMarkerHits(hits: readonly MarkerHit[], maxFiles = 4): string {
  if (hits.length === 0) {
    return "";
  }
  const shown = hits
    .slice(0, maxFiles)
    .map((hit) => `${hit.path}（第 ${hit.lines.join("、")} 行）`);
  if (hits.length > maxFiles) {
    shown.push(`等共 ${hits.length} 个文件`);
  }
  return shown.join("、");
}
