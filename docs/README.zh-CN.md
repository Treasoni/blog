# 博客写作指南

[返回个人博客首页说明](../README.md)

## 选择文章目录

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
2. 确认可以发布后，将 `draft` 改为 `false`。运行 `pnpm check`、`pnpm build` 和 `pnpm preview`，用文章标题测试站内搜索。
3. 只暂存本次文章和配图，核对文件列表与正文。下面的命令适用于上面的独立目录示例。

```sh
git add -- src/content/posts/reading-notes/
git diff --cached --stat
git diff --cached
```

确认内容后再提交并推送。推送会更新 GitHub 仓库，网站上线时间取决于部署配置。
