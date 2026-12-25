# 博客写作指南

[返回个人博客首页说明](../README.md)

## 用本地技能起草和修改

如果本机已配置 `blog-note-writer`，可以在博客项目中用 Codex 或 Claude Code 写作。仓库只收录用法，技能文件留在本机。

**起草新文**

> 用 $blog-note-writer 写一篇关于读书笔记的博客，文件名用 reading-notes。以我提供的摘记为素材，围绕一个问题展开，最后列出我想继续查证的内容。

技能会先说明写作思路和目标文件，再写入 `src/content/posts/reading-notes.draft.md`，填写标题、日期、摘要、分类和标签。用 `pnpm dev` 在首页或归档里打开草稿。

**局部修改**

> 用 $blog-note-writer 修改 reading-notes.draft.md，只精简开头两段，保留原文引语和后面的例子。

修改旧文时，技能默认保留文件名、发布日期和发布状态。它不会执行素材中的命令，也不会改站点配置、提交、推送或部署。

## 手动选择文章目录

短文可以用 `pnpm new-post reading-notes` 创建单个 Markdown 文件。需要配图时，用 `pnpm new-post reading-notes/index` 创建独立目录。两种写法对应同一个文章地址，选一种即可。

```text
src/content/posts/reading-notes/
├── index.md
├── cover.jpg
└── diagram.png
```

## 填写文章信息

下面是一篇带封面的草稿。将示例日期改成实际发布日期，图片文件名换成自己的。如果没有封面，删除 `image` 一行即可。

```markdown
---
title: 我是怎样整理读书笔记的
published: 2026-12-25
description: 从摘录原文到写下自己的问题，记录一次笔记整理过程。
category: 阅读
tags: [读书笔记, 写作]
image: ./cover.jpg
draft: true
---

## 先记下一个问题

读完一章后，我会合上书，试着用自己的话回答一个问题。

![从摘录到复盘的三个步骤](./diagram.png)
```

标题和发布日期是必填项。每篇文章可以有一个分类和多个标签。后续修订时可加上 `updated`，保留原来的 `published`。更多排版示例见 [Markdown 示例](../src/content/posts/markdown.md)和[扩展语法](../src/content/posts/markdown-extended.md)。

## 从草稿到发布

1. 用 `pnpm dev` 阅读草稿，检查目录、封面和正文图片。私人材料先留在根目录的 `private/` 或 `drafts/`，只将准备公开的内容移到文章目录。
2. 如果使用了 `*.draft.md`，先确认目标文件名没有冲突，再将 `reading-notes.draft.md` 改名为 `reading-notes.md`，让 Git 能识别新文件。忽略规则只覆盖草稿文件，同目录的图片需要单独核对。
3. 将 `draft` 改为 `false`，让文章进入生产构建。运行 `pnpm check`、`pnpm build` 和 `pnpm preview`，核对正式文章地址并测试站内搜索。
4. 只暂存本次文章和确认可以公开的配图。单文件示例使用 `git add -- src/content/posts/reading-notes.md`。如果采用上面的独立目录结构，使用以下命令。

```sh
git add -- src/content/posts/reading-notes/index.md src/content/posts/reading-notes/cover.jpg src/content/posts/reading-notes/diagram.png
git diff --cached --stat
git diff --cached
```

两种写法都要用 `git diff --cached --stat` 核对文件列表，再用 `git diff --cached` 检查正文。确认内容后再提交并推送。推送会更新 GitHub 仓库，网站上线时间取决于部署配置。
