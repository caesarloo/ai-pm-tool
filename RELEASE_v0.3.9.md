# AI PM Tool v0.3.9

[English](#english) | [中文](#chinese)

---

## English

**Release Date:** 2026-12-10

### Update

Fixes a failed SVN commit when a new requirement is submitted under a renamed file, and upgrades the bundled SVN client so that only the configured `svn` executable is used.

**1. New requirement submit no longer fails with E200009**

Creating a requirement writes a temporary file (for example `新需求-20261210-172011.md`) and renames it to the requirement name on submit. That old path was never added to version control, but it was still passed to `svn commit`; svn rejected the whole commit with `E200009: ... is not under version control`, so the note was written locally but never committed. The old path is now included only when `svn delete` confirms it was already versioned; a brand-new requirement commits just the new file.

**2. SVN client is configurable and never falls back**

`@caesarloo/simple-svn-client` is upgraded from 0.2.0 to 0.3.2. On Windows only the configured client is used (default `C:\Program Files\TortoiseSVN\bin\svn.exe`); it does not fall back to another `svn`. A new setting, "SVN executable path", lets you point the plugin at a different client; leave it empty to use the TortoiseSVN default. The upgrade also includes the 0.3.0–0.3.2 fixes: non-ASCII path handling for `svn add`, GBK short-output decoding, and single-client resolution.

### Release Assets

- `dist/main.js` - Plugin main program
- `dist/manifest.json` - Plugin manifest
- `dist/styles.css` - Plugin styles

---

## Chinese / 中文

**发布日期：** 2026-12-10

### 版本更新

修复「新增需求」在提交时因文件改名导致的 SVN 提交失败，并升级内置 SVN 客户端，使插件只使用配置的那一个 `svn`。

**1. 新增需求提交不再报 E200009**

新增需求时先写临时文件（如 `新需求-20261210-172011.md`），提交时再按需求名称改名。旧路径从未纳入版本控制，却仍被塞进 `svn commit` 的路径列表，svn 因此整单报 `E200009: ... is not under version control`，笔记已写入本地但没提交成功。现在只有 `svn delete` 确认旧路径已纳入版本控制时才一并提交删除；全新需求只提交新文件。

**2. SVN 客户端可配置、且不回退**

`@caesarloo/simple-svn-client` 从 0.2.0 升级到 0.3.2。Windows 上只使用配置的客户端（默认 `C:\Program Files\TortoiseSVN\bin\svn.exe`），不会自动改用其他 `svn`。新增设置项「SVN 可执行文件路径」，可指到别的客户端；留空即用 TortoiseSVN 默认路径。同时带上 0.3.0–0.3.2 的修复：`svn add` 的非 ASCII 路径处理、GBK 短输出解码、单一客户端解析。

### 发布附件

- `dist/main.js` - 插件主程序
- `dist/manifest.json` - 插件清单
- `dist/styles.css` - 插件样式
