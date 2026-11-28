# AI PM Tool v0.3.8

[English](#english) | [中文](#chinese)

---

## English

**Release Date:** 2026-11-28

### Update

A packaging-only release: the release workflow now also triggers on bare version tags, so the Release tag Obsidian looks up and the tag that triggers the build are the same one. No plugin behavior changes.

**1. Release tag matches the manifest version**

Obsidian's community directory requires the Release's tag to equal `manifest.json`'s `version` (for example `0.3.8`, not `v0.3.8`). The workflow now accepts both forms; going forward this repository is released with a bare version tag, so each version has a single tag instead of a `v`-prefixed one plus a bare one.

### Release Assets

- `dist/main.js` - Plugin main program
- `dist/manifest.json` - Plugin manifest
- `dist/styles.css` - Plugin styles

---

## Chinese / 中文

**发布日期：** 2026-11-28

### 版本更新

只改发布流程的版本：release workflow 现在也接受不带 v 的版本号 tag，使触发构建的 tag 与 Obsidian 查找 Release 用的 tag 是同一个。插件行为无变化。

**1. Release 的 tag 与 manifest 版本一致**

Obsidian 社区要求 Release 的 tag 等于 `manifest.json` 的 `version`（如 `0.3.8`，不是 `v0.3.8`）。workflow 现在两种形态都接受；本仓库今后用裸版本号 tag 发布，每个版本只有一个 tag，不再同时出现 `v` 前缀 tag 与裸 tag 两个。

### 发布附件

- `dist/main.js` - 插件主程序
- `dist/manifest.json` - 插件清单
- `dist/styles.css` - 插件样式
