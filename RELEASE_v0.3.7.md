# AI PM Tool v0.3.7

[English](#english) | [中文](#chinese)

---

## English

**Release Date:** 2026-11-28

### Update

This release aligns the repository's lint setup with Obsidian's official ruleset, fixes the issues it surfaced, and adds automatic dependency tracking. No workflow or API changes.

**1. Lint aligned with eslint-plugin-obsidianmd recommended**

`eslint.config.mjs` now builds on `obsidianmd.configs.recommended`; the plugin is pinned to 0.6.0. Repo-specific settings are kept as explicit overrides: the `sentence-case` brand/acronym word lists, `prefer-create-el: error`, `no-unsafe-argument` and `no-misused-promises` as errors, and `no-unsanitized/method` off for the Node-side `tests/*.mjs` scripts (their dynamic `import()` is not HTML injection).

**2. Frontmatter and LLM values no longer stringify objects**

A typed `asString` helper now converts values only when they are string, number or boolean; objects and arrays fall back to an empty string. Previously a malformed frontmatter value or LLM field could be written back as `[object Object]`.

**3. UI text normalized to the official sentence-case rule**

Six UI strings were adjusted to the casing the Obsidian rule expects (for example `PDF/office`, `templater`, `Frontmatter`, `r=规则 · l=LLM`, `SVN diff`). The auto-growing textarea now sets its height in a single dynamic style update instead of two calls.

**4. Dependency updates tracked automatically**

Added `.github/dependabot.yml` (weekly npm checks, at most 5 open PRs).

### Release Assets

- `dist/main.js` - Plugin main program
- `dist/manifest.json` - Plugin manifest
- `dist/styles.css` - Plugin styles

---

## Chinese / 中文

**发布日期：** 2026-11-28

### 版本更新

本版把仓库的 lint 配置对齐到 Obsidian 官方规则集、修掉它报出的问题，并加上依赖自动跟踪。工作流与接口无变化。

**1. lint 配置对齐 eslint-plugin-obsidianmd 的 recommended**

`eslint.config.mjs` 改为以 `obsidianmd.configs.recommended` 为基座，插件固定 0.6.0。本仓库的既有设置保留为显式覆盖：`sentence-case` 的品牌词/缩写词表、`prefer-create-el: error`、`no-unsafe-argument` 与 `no-misused-promises` 保持 error、`tests/*.mjs` 这类 Node 脚本关掉 `no-unsanitized/method`（动态 `import()` 不是 HTML 注入）。

**2. frontmatter 与 LLM 值不再把对象转成字符串**

新增类型化 `asString` 工具函数：只在字符串/数字/布尔时转换，对象与数组回落空字符串。此前格式异常的 frontmatter 值或 LLM 字段可能被写回成 `[object Object]`。

**3. UI 文案按官方 sentence-case 规则归一**

六处 UI 文案按 Obsidian 规则的期望大小写调整（如 `PDF/office`、`templater`、`Frontmatter`、`r=规则 · l=LLM`、`SVN diff`）。自动增高的文本框改为一次动态样式设置，不再分两次调用。

**4. 依赖更新自动跟踪**

新增 `.github/dependabot.yml`（每周检查 npm 依赖，最多 5 个 PR）。

### 发布附件

- `dist/main.js` - 插件主程序
- `dist/manifest.json` - 插件清单
- `dist/styles.css` - 插件样式
