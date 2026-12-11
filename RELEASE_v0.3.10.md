# AI PM Tool v0.3.10

[English](#english) | [中文](#chinese)

---

## English

**Release Date:** 2026-12-11

### Update

Fixes the text boxes in the "Add requirement" dialog growing taller on every keystroke.

**1. Auto-growing text boxes no longer accumulate height**

The "Add requirement" dialog auto-sizes its text boxes to fit their content, but it measured the content against the height it had applied on the previous keystroke instead of against the natural content height. Whenever the real border thickness was not exactly the assumed 2 px, or the box model was `content-box`, every input added another step: a 0 border grew the box by 2 px per keystroke, and `content-box` grew it by the padding plus 2 px.

The height is now cleared before measuring, and the actual border thickness (`offsetHeight - clientHeight`) is used instead of a hard-coded 2 px. The box therefore stays the same while the text fits, and only grows when a new line is actually needed. This applies to the requirement description, the field editors (background, value, function points, and the other multi-line fields) and the body editor.

### Release Assets

- `dist/main.js` - Plugin main program
- `dist/manifest.json` - Plugin manifest
- `dist/styles.css` - Plugin styles

---

## Chinese / 中文

**发布日期：** 2026-12-11

### 版本更新

修复「新增需求」弹窗里的文本框每输入一次就变高一点的问题。

**1. 自动增高的文本框不再累积高度**

「新增需求」弹窗会按内容自动调整文本框高度，但它是拿上一次设置的高度当内容高度来重新测量。只要实际边框厚度不是假定的 2px，或者盒模型是 `content-box`，每输入一次就会再加一截：边框为 0 时每次 +2px，`content-box` 时每次加一个 padding 再加 2px。

现在测量前先把内联高度清空，并用实际边框厚度（`offsetHeight - clientHeight`）替代写死的 2px。因此内容放得下时高度保持不变，只有真正换行才增高。适用范围包括需求描述、各字段编辑框（需求背景简述、价值描述、功能点等多行字段）以及正文编辑框。

### 发布附件

- `dist/main.js` - 插件主程序
- `dist/manifest.json` - 插件清单
- `dist/styles.css` - 插件样式
