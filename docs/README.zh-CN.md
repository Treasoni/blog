# 博客使用指南

[返回仓库首页](../README.md) · [查看文章源码](../src/content/posts/) · [打开 GitHub Actions](https://github.com/Treasoni/blog/actions)

这个项目用 Astro 把 Markdown 文章生成静态网页，用 Pagefind 提供站内搜索。当前站点地址配置为 [https://blog.mindlab.top/](https://blog.mindlab.top/)。

| 我想做什么 | 从哪里开始 |
| --- | --- |
| 在新电脑上打开博客 | [首次运行](#首次运行) |
| 替换示例头像、简介，修改导航或域名 | [配置站点](#配置站点) |
| 写新文章、配图或修改旧文 | [写第一篇草稿](#写第一篇草稿) · [管理文章和配图](#管理文章和配图) |
| 把文章推送到 GitHub | [检查并提交文章](#检查并提交文章) |
| 确认构建通过，取得服务器要用的文件 | [查看三个工作流](#查看三个工作流) · [下载并核对网页包](#下载并核对网页包) |
| 更新网站或定位问题 | [在服务器上使用网页包](#在服务器上使用网页包) · [常见问题](#常见问题) |

## 首次运行

准备好 Git 和 Node.js。建议使用 Node.js 22，与生成网页包的环境一致。项目也在 Node.js 24 上执行检查和构建。[package.json](../package.json) 指定 pnpm 9.14.4。

第一次获取代码时，在准备存放项目的目录中运行以下命令。已有仓库可以直接进入包含 `package.json` 和 `pnpm-lock.yaml` 的目录。下文命令都从这个目录运行。

```sh
git clone https://github.com/Treasoni/blog.git
cd blog
```

检查版本，安装锁文件指定的依赖，然后启动开发服务器。

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm dev
```

如果没有安装 pnpm，或版本不一致，可以用 Node.js 附带的 `npx` 指定版本。后面的命令也可以把开头的 `pnpm` 换成 `npx --yes pnpm@9.14.4`。

```sh
npx --yes pnpm@9.14.4 install --frozen-lockfile
npx --yes pnpm@9.14.4 dev
```

打开终端显示的地址，通常是 [http://localhost:4321/](http://localhost:4321/)。首次运行可以从首页打开一篇文章，再点导航栏的「归档」和「关于」。保存文章后，浏览器会自动刷新。按 `Ctrl+C` 停止服务。

**以后每次写作**，先用 `git status -sb` 确认当前分支和修改。若在 `main` 且工作区干净，运行 `git pull --ff-only` 同步远端，再运行 `pnpm dev`。如果依赖清单或锁文件有更新，先重新运行 `pnpm install --frozen-lockfile`。

## 配置站点

首次使用先检查 [src/config.ts](../src/config.ts) 中的个人资料。当前姓名和简介仍是示例文字，社交链接也需要按自己的情况调整。

| 要修改的内容 | 位置 | 修改方法 |
| --- | --- | --- |
| 站点名称、语言和主题色 | `siteConfig` | 修改 `title`、`subtitle`、`lang` 和 `themeColor.hue`。简体中文用 `zh_CN`。 |
| 头像、姓名、简介和社交链接 | `profileConfig` | 修改 `avatar`、`name`、`bio` 和 `links`。不展示社交链接时可设为 `links: []`。 |
| 首页横幅和文章目录 | `siteConfig.banner`、`siteConfig.toc` | 设置各自的 `enable` 开关。横幅图片用 `banner.src`，目录层级用 `toc.depth`。 |
| 顶部导航 | `navBarConfig.links` | 调整 `Home`、`Archive` 和 `About` 的顺序。 |
| 关于页正文 | [about.md](../src/content/spec/about.md) | 直接编辑 Markdown，在 `/about/` 查看效果。 |
| 文章末尾的许可说明 | `licenseConfig` | 按需修改许可名称、链接和显示开关。主题代码许可见 [LICENSE](../LICENSE)。 |
| 正式域名和访问路径 | [astro.config.mjs](../astro.config.mjs) | 当前 `site` 为 `https://blog.mindlab.top/`，`base` 为 `/`。换域名后重新构建，核对 RSS 和站点地图里的网址。 |

以更换头像为例，把图片放在 `src/assets/images/avatar.png`，将 `profileConfig.avatar` 改为 `"assets/images/avatar.png"`。如果图片放在 `public/avatar.png`，则填写 `"/avatar.png"`。横幅沿用这套规则。放入 `public/` 的文件会随网站一起发布。

## 写第一篇草稿

用编辑器新建 `src/content/posts/reading-notes.draft.md`，复制下面的内容。将日期换成实际发布日期。示例无需额外图片，可以直接预览。

```markdown
---
title: 我是怎样整理读书笔记的
published: 2026-12-25
description: 从摘录原文到写下自己的问题，记录一次笔记整理过程。
category: 阅读
tags: [读书笔记, 写作]
draft: true
---

## 先记下一个问题

读完一章后，我会合上书，试着用自己的话回答一个问题。
```

运行 `pnpm dev`，从首页或归档打开「我是怎样整理读书笔记的」。开发模式会列出草稿，搜索框使用模拟结果。真实搜索需要在构建后测试。

**草稿有两道独立的设置。**

- `draft: true` 让正式构建跳过该文章。即使不生成网页，提交到 Git 的 Markdown 仍可被有仓库访问权限的人阅读。
- `*.draft.md` 让 [Git 忽略规则](../.gitignore)排除尚未跟踪的草稿文件。文件名本身不能阻止本地构建生成网页，也不会隐藏同目录的图片或已跟踪的文件。

原始摘记、私人图片和其他不准备公开的材料请放在仓库根目录的 `private/` 或 `drafts/`。只把准备用于文章的素材移入文章目录。

### 可选的本地写作技能

如果本机已配置 `blog-note-writer`，可以用 Codex 或 Claude Code 起草新文，或修改已有文件。技能文件保存在本机，克隆仓库后仍可按上面的方法手写文章。

> 用 $blog-note-writer 写一篇关于读书笔记的博客，文件名用 reading-notes。以我提供的摘记为素材，围绕一个问题展开，最后列出我想继续查证的内容。

> 用 $blog-note-writer 修改 reading-notes.draft.md，只精简开头两段，保留原文引语和后面的例子。

技能默认保留旧文的文件名、发布日期和发布状态。提交、推送和部署由你决定。

## 管理文章和配图

### 文章信息

文章信息写在文件开头，用两行 `---` 包住。字段定义见 [src/content/config.ts](../src/content/config.ts)。

| 字段 | 说明 |
| --- | --- |
| `title` | 必填。文章标题。含英文冒号和空格时，建议把整个标题放在引号内。 |
| `published` | 必填。用不带引号的日期，如 `2026-12-25`。文章按发布日期倒序排列，未来日期也会显示，无法用于定时发布。 |
| `updated` | 修订日期，写法同 `published`。修改旧文时保留原发布日期。 |
| `description` | 文章摘要，建议用一两句话概括读者能从文章中获得什么。 |
| `category`、`tags` | 一篇文章可有一个分类和多个标签，如 `category: 阅读`、`tags: [阅读, 写作]`。 |
| `draft` | 用 `true` 或 `false`。省略时默认为 `false`。 |
| `image`、`lang` | 可选的封面路径和文章语言。没有封面时可省略 `image`。 |

### 文件名决定默认网址

| 写法 | 文件 | 正式网址路径 |
| --- | --- | --- |
| 单篇文件 | `src/content/posts/reading-notes.md` | `/posts/reading-notes/` |
| 独立目录 | `src/content/posts/reading-notes/index.md` | `/posts/reading-notes/` |

两种结构选一种。修改标题可以保留网址，移动文件或改名可能让旧链接失效。修改已有文章时，直接编辑原文件即可。

如果从空白模板开始，可以运行 `pnpm new-post reading-notes` 或 `pnpm new-post reading-notes/index`。[新建脚本](../scripts/new-post.js)会创建目录、填入当天日期，并将参数作为初始标题。**默认值是 `draft: false`**，即使文件名带 `.draft` 也一样。脚本会拒绝覆盖同名文件，但不会检查两种结构的网址是否冲突。已跟着上文创建草稿的读者可以跳过这一步。

### 带图文章

将文章和图片放在同一个目录，结构可以参考 [guide 示例](../src/content/posts/guide/index.md)。

```text
src/content/posts/reading-notes/
├── index.md
├── cover.jpg
└── diagram.png
```

在文章信息里加上 `image: ./cover.jpg` 设置封面，在正文需要插图的位置另写一行 `![从摘录到复盘的三个步骤](./diagram.png)`。文件名的大小写要和磁盘上一致。更多写法见 [Markdown 示例](../src/content/posts/markdown.md)、[扩展语法](../src/content/posts/markdown-extended.md)和[代码块示例](../src/content/posts/expressive-code.md)。

## 检查并提交文章

### 让草稿进入正式构建

停掉开发服务器，确认目标文件名和正式网址都没有被其他文章占用。按文章结构选择一种改名方式。

- 单篇文件，把 `reading-notes.draft.md` 改名为 `reading-notes.md`。
- 独立目录，把 `reading-notes/index.draft.md` 改名为 `reading-notes/index.md`，图片保留在原目录。

在文件中把 `draft: true` 改成 `draft: false`。检查标题、日期和图片路径，然后依次运行以下命令。若某一步失败，先处理错误再继续。

```sh
pnpm exec biome ci ./src --reporter=github
pnpm run check
pnpm run build
pnpm preview
```

第一条命令用仓库里的 Biome 检查源码。`pnpm lint` 和 `pnpm format` 都会写入源码，只想检查时用上面的命令。`pnpm run check` 执行 Astro 检查。`pnpm run build` 先生成静态网页，再生成 Pagefind 搜索索引。直接运行 `pnpm astro build` 会跳过搜索索引。

在 `pnpm preview` 输出的本地地址上逐项检查。

- [ ] 从首页和归档都能打开新文章，正式路径为 `/posts/reading-notes/`。如果之前收藏了草稿链接，请改用正式地址。
- [ ] 标题、日期、目录、分类、标签和图片正确。用手机宽度检查长代码和图片是否超出屏幕。
- [ ] 用搜索框查询「读书笔记」，打开结果后能看到文章正文。
- [ ] 打开 `/rss.xml` 检查新文章和正式域名。若保留了其他草稿，确认它们没有出现在预览里。

修改后要重新构建并启动预览。`dist/` 和 `.astro/` 由工具生成，直接修改其中的内容会在下次生成时丢失。

### 提交和推送

按 `Ctrl+C` 停止预览。下面以有仓库写入权限、在 `main` 上提交单文件文章为例。先用 `git status -sb` 确认分支和改动。

```sh
git status -sb
git add -- src/content/posts/reading-notes.md
```

若采用带图目录结构，把上面的 `git add` 换成下面这一条，文件名按实际情况填写。

```sh
git add -- src/content/posts/reading-notes/index.md src/content/posts/reading-notes/cover.jpg src/content/posts/reading-notes/diagram.png
```

检查暂存区的文件列表和正文，确认没有带上其他工作、私人材料或凭据。阅读差异时可按 `q` 退出。

```sh
git diff --cached --stat
git diff --cached --check
git diff --cached
```

如果 `git diff --cached --check` 提示 `trailing whitespace`，删除对应行末尾的空格，再对修改过的文件执行 `git add` 并重新检查。`pnpm new-post` 生成的模板中，`draft: false` 行末就有一个空格。

确认无误后提交并推送，记下最后一条命令输出的完整提交编号。

```sh
git commit -m "发布文章《我是怎样整理读书笔记的》"
git push origin main
git rev-parse HEAD
```

如果采用分支协作，先推送自己的分支并向 `main` 发起合并请求。合并后使用 **`main` 上的提交编号** 核对网页包。

## 查看三个工作流

打开 [GitHub Actions](https://github.com/Treasoni/blog/actions)，找到分支为 `main`、事件为 `push`、提交编号与本次推送一致的运行。三个工作流独立执行，建议等到同一次提交全部通过再使用网页包。

| 工作流 | 触发条件 | 验收内容 |
| --- | --- | --- |
| [Code quality](../.github/workflows/biome.yml) | 推送到 `main` 或向其发起合并请求 | 使用 Biome 2.2.5 检查 `src/`。 |
| [Build and Check](../.github/workflows/build.yml) | 推送到 `main` 或向其发起合并请求 | 在 Node.js 22、24 上各执行一次 Astro 检查和一次网页构建，共四项任务。 |
| [Build blog](../.github/workflows/blog.yml) | 推送到 `main` | 使用 Node.js 22 和 pnpm 9.14.4 构建网页和搜索索引，记录提交编号。搜索测试通过后上传 `blog-dist`，再下载、解压、校验并复测搜索。 |

正常推送时，三个工作流共六项任务通过，额外的清理任务 **Delete failed blog-dist** 显示为跳过。仅修改文档并推送到 `main` 也会触发构建。连续推送时，较早的 `Build blog` 运行可能被取消，请查看目标提交的状态。

### 复现中文搜索测试

展开 `Build blog` 的 **Test Chinese search in the built site** 步骤，可以查看 20 个查询和桌面、手机搜索框的测试结果。若测试失败，这次运行会停在上传之前。请先查看失败的查询词或页面，再在仓库根目录复现。

```sh
pnpm exec playwright install --only-shell chromium
pnpm run build
pnpm run test:search
```

首次使用或升级 Playwright 后运行第一条命令。测试会自动启动并关闭 `127.0.0.1:4173` 上的预览服务，读取本次构建的 `dist/`。修改文章或搜索功能后，先重新构建再测试。

[搜索测试](../tests/search.spec.js)从关于页选取仍在正文中的中文词，检查搜索结果能否打开对应页面。新增文章可以改变排名。若重写关于页后所有测试词都已移除，请同步更新测试文件中的 `chinese` 词表。

## 下载并核对网页包

### 上传后的自动校验

在 `Build blog` 的 **Upload blog-dist** 后查看以下步骤。请等到整个工作流成功后再使用网页包。

1. **Download uploaded blog-dist** 按上传步骤返回的产物 ID 直接下载 ZIP。若 GitHub 暂时无法提供该文件，最多重试 4 次。
2. **Verify SHA-256 and extract blog-dist** 将 ZIP 的 SHA-256 与上传时的值比对。校验通过后，移走原来的 `dist/`，解压到新目录，避免混入原构建的文件。
3. **Verify downloaded blog-dist** 逐文件比对两个目录，再用[校验脚本](../scripts/verify-blog-dist.py)核对 `__build.txt`、RSS 文章、站点地图和 Pagefind 收录页面。校验以实际生成的页面为准，新增文章后无需手动改数量。
4. **Test Chinese search in downloaded blog-dist** 使用解压后的网页重新运行中文搜索及桌面、手机视口测试。

以上任一步骤失败时，**Delete failed blog-dist** 会核对产物 ID、名称和运行编号，只删除本次上传的 `blog-dist`。清理成功后，原构建仍显示失败，展开第一个报错步骤即可排查原因。上传前失败或运行被取消时，清理任务会跳过。

删除权限只授予清理任务。若 GitHub 接口持续不可用、权限不足或产物信息不匹配，清理任务会报错，网页包可能仍在 Artifacts 中。请勿部署该包。

如需在本地复查解压包的提交号与页面索引，可在仓库根目录执行以下命令，将目录和 `COMMIT_SHA` 换成实际解压目录和目标运行的完整提交号。脚本使用 Python 3.10 及以上版本的标准库。

```sh
python3 scripts/verify-blog-dist.py ../blog-dist-RUN_ID COMMIT_SHA
```

### 用浏览器下载

1. 登录 GitHub，进入 [Build blog 运行列表](https://github.com/Treasoni/blog/actions/workflows/blog.yml)。选中目标提交对应的成功运行。
2. 在运行摘要页底部找到 **Artifacts**，点击 **blog-dist**，将压缩包解压到一个新目录。网页包保留 **14 天**。
3. 找到直接包含 `index.html` 的目录，打开同级的 `__build.txt`。它应当与刚才记录的完整提交编号一致。若不一致，先核对分支和运行记录。

网页包里可以重点检查这些文件。只有 GitHub 的 `Build blog` 步骤会额外写入 `__build.txt`，本地 `pnpm run build` 不会生成它。

```text
index.html             首页
__build.txt            生成这一版网页的 Git 提交编号
_astro/                构建生成的脚本、样式等资源
pagefind/pagefind.js   搜索脚本，需保留整个 pagefind 目录
posts/                 文章页面
rss.xml                RSS 订阅
sitemap-index.xml      站点地图入口
```

### 可选的命令行下载

已经安装并登录 GitHub CLI 的用户，可以查询最近几次主分支构建。先对照 `headSha`，再确认 `conclusion` 为 `success`，记下同一行的 `databaseId`。

```sh
gh run list --repo Treasoni/blog --workflow blog.yml --branch main --event push --limit 5 --json databaseId,headSha,conclusion,url
```

将下面两处 `RUN_ID` 都替换成刚才的数字编号。指定一个新的目录，避免与旧版本的文件混在一起。

```sh
gh run download RUN_ID --repo Treasoni/blog --name blog-dist --dir ../blog-dist-RUN_ID
```

如果本机装有 Python 3，可以在仓库根目录运行以下命令，直接预览解压后的网页包。把 `RUN_ID` 换成同一个编号，Windows 可将 `python3` 换成 `py -3`。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory ../blog-dist-RUN_ID
```

打开 [本机预览地址](http://127.0.0.1:8000/)，测试首页、文章和搜索，检查 [版本标记](http://127.0.0.1:8000/__build.txt)。完成后按 `Ctrl+C` 停止服务。

## 在服务器上使用网页包

**推送代码后，GitHub 负责生成网页包。** 当前仓库的三个工作流都没有连接腾讯云。若服务器已配置自动拉取任务，先检查该任务的执行记录，避免手动上传与自动更新相互覆盖。

如果需要手动发布到腾讯云上的静态网站，可按以下顺序操作。

1. 确认域名已解析到目标服务器，站点已绑定 `blog.mindlab.top` 并配置 HTTPS。在 1Panel 等管理面板里确认这个站点使用的实际网站根目录。
2. 保留上一版可用的网页和配置。把核对过的网页包解压到独立的新目录，确认 `index.html`、`_astro/` 和 `pagefind/` 位于同一层。
3. 优先将网站根目录切换到新目录，让域名根路径直接读到 `index.html`。如果只能在原目录更新，先备份再核对新旧文件清单，避免已删除的文章仍可通过旧网址访问。保留服务器自己的配置和证书，无需上传仓库源码或 `node_modules/`。
4. 访问 [首页](https://blog.mindlab.top/)、[归档](https://blog.mindlab.top/archive/) 和 [线上版本标记](https://blog.mindlab.top/__build.txt)。核对提交编号，打开新文章，检查图片和搜索。若异常，可先切回上一版网页目录，再检查构建和服务器日志。

## 常见问题

| 现象 | 排查方法 |
| --- | --- |
| 找不到 `pnpm`，或安装时报锁文件不一致 | 先用 `npx --yes pnpm@9.14.4 install --frozen-lockfile`。若仍失败，核对 `package.json` 和 `pnpm-lock.yaml` 是否来自同一版代码。 |
| Astro 提示文章字段校验失败 | 打开报错的 Markdown，检查开头和结尾的 `---`、必填标题、无引号的日期、布尔值和标签数组。 |
| 本地看得到文章，GitHub 构建后却没有 | 确认已去掉 `.draft`、改为 `draft: false`，并在 GitHub 对应提交里找得到文章和配图。 |
| 本机图片正常，构建报错或线上图片丢失 | 核对大小写和相对路径，检查图片是否随文章一起提交。文章封面与头像的路径起点不同。 |
| 搜索结果总是相同或没有结果 | 开发模式使用模拟数据。请重新执行 `pnpm run build` 和 `pnpm preview`。线上检查 `/pagefind/pagefind.js` 能否访问，并确认已上传完整索引。 |
| `Code quality` 失败 | 运行 `pnpm exec biome ci ./src` 查看具体文件和行号。需要自动修复时先保存其他改动，运行 `pnpm lint` 后检查 `git diff`。 |
| 工作流失败或找不到 `blog-dist` | 核对是否为 `main` 的 `Build blog`，检查首个报错步骤和清理任务日志。上传后验证失败的包会自动清理，成功的包保留 14 天。过期后可在有权限时重新运行目标构建。 |
| GitHub 已通过，线上仍是旧文章 | 对比提交编号、网页包及线上 `__build.txt`。不同则检查部署任务与网站根目录，一致时再检查浏览器或 CDN 缓存。 |
