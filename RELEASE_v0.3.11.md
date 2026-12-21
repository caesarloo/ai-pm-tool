# AI PM Tool v0.3.11

[English](#english) | [中文](#chinese)

---

## English

**Release Date:** 2026-12-21

### Update

Adds a persistent SVN conflict-marker warning to the project overview and a check after manual sync, so conflict markers committed upstream no longer go unnoticed.

**1. Project overview checks requirement notes for conflict markers**

On every refresh, the project overview reads the Markdown notes in the configured requirement directory and checks their bodies for SVN conflict-marker lines. A match shows a persistent red warning at the top of the overview listing the affected files and marker line numbers; files that could not be read are listed separately as not checked. Cards for affected notes get a red border and a `⚠️ 含冲突标记` badge. The check is read-only and uses the same marker rule as the existing write-back guard. Only `.md` files in the requirement directory are scanned; attachments and files outside that directory are not scanned.

**2. Manual sync reports conflict markers found after the update**

After a manual sync, the overview checks the requirement notes again by reading them directly from disk, bypassing a potentially stale vault cache. If the update succeeds and any note contains conflict markers, a Notice lists the affected files and line numbers. This covers files whose markers were committed upstream: `svn status` is clean and SVN reports no conflict, so they are not in the native conflict list. Markers are reported only; the plugin does not resolve or delete them automatically.

### Release Assets

- `dist/main.js` - Plugin main program
- `dist/manifest.json` - Plugin manifest
- `dist/styles.css` - Plugin styles

---

## Chinese / 中文

**发布日期：** 2026-12-21

### 版本更新

项目总览新增常驻的 SVN 冲突标记警示，手动同步后再检查一次，让上游提交进来的冲突标记不再没人发现。

**1. 项目总览巡检需求笔记正文里的冲突标记**

每次刷新时，项目总览读取配置的需求笔记目录下的 Markdown 文件，检查正文里的 SVN 冲突标记行。命中时在总览顶部显示常驻红色警示，列出受影响的文件与标记行号；读取失败的文件单独列为未能判定。命中卡片加红色边框和「⚠️ 含冲突标记」徽标。巡检是只读的，判据复用已有写回闸门的行首冲突标记规则，只扫描需求目录下的 `.md` 文件，不扫描附件与配置目录之外的文件。

**2. 手动同步后提示更新发现的冲突标记**

手动同步后，总览会以磁盘直读方式再次检查需求笔记，绕过可能滞后的 vault 缓存。如果更新成功且仍有笔记包含冲突标记，则弹出 Notice 列出受影响的文件与行号。这覆盖标记已被上游提交进仓库的情况：`svn status` 是干净的、SVN 不报冲突，所以它们不在原生冲突列表里。插件只报告，不自动解决或删除这些标记。

### 发布附件

- `dist/main.js` - 插件主程序
- `dist/manifest.json` - 插件清单
- `dist/styles.css` - 插件样式
