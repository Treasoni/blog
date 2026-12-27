# 向往自由的个人博客

这里记录我的学习笔记和实践经历。文章用 Markdown 编写，网站由 Astro 生成，默认使用简体中文。你可以在归档里按分类或标签浏览文章，也可以使用全文搜索和 RSS 订阅。

**[项目使用指南](docs/README.zh-CN.md)** · [浏览文章](src/content/posts/) · [关于页](src/content/spec/about.md) · [查看构建结果](https://github.com/Treasoni/blog/actions)

第一次使用可以跟着指南[写一篇草稿](docs/README.zh-CN.md#写第一篇草稿)，再[检查并提交文章](docs/README.zh-CN.md#检查并提交文章)。要更新服务器上的网站，请先[下载并核对网页包](docs/README.zh-CN.md#下载并核对网页包)。

## 本地预览

建议使用 Node.js 22 和项目指定的 pnpm 9.14.4。在仓库根目录运行以下命令。还没有安装 pnpm 时，可参考[首次运行](docs/README.zh-CN.md#首次运行)。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的地址，通常是 [localhost:4321](http://localhost:4321)。开发模式会显示草稿，搜索使用模拟结果。要测试真实搜索，请按下文构建并预览。

## 写一篇文章

### 使用本地写作技能

我在本地的 Codex 和 Claude Code 中使用 `blog-note-writer` 整理素材、起草文章和修改旧文。例如，在 Codex 中可以这样提问。

> 用 $blog-note-writer 把下面的读书笔记整理成一篇博客草稿。保留我的疑问，把书中观点和自己的理解分开写。

新稿默认保存在 `src/content/posts/文章名.draft.md`，并设置 `draft: true`。用 `pnpm dev` 即可预览。技能只写指定的文章，提交和发布由我自己决定。技能文件仅保存在本地，克隆仓库后也可以直接手动写作。

### 手动新建文章

```sh
pnpm new-post my-post/index
```

打开 `src/content/posts/my-post/index.md`，将标题改成文章名，配图放在同一目录。文件夹名会出现在文章网址里，发布后尽量保持不变。

**`pnpm new-post` 默认生成正式文章。** 尚未写完时，将文件开头的 `draft` 改为 `true`。这只会让生产构建排除草稿。要让 Git 同时忽略新稿，可使用 `*.draft.md` 文件名。私人笔记和附件请放在仓库根目录下已被 [.gitignore](.gitignore) 排除的 `drafts/` 或 `private/` 中。

## 维护站点

| 想修改的内容 | 文件 |
| --- | --- |
| 博客名称、语言、导航、头像和个人简介 | [src/config.ts](src/config.ts) |
| 关于页正文 | [src/content/spec/about.md](src/content/spec/about.md) |
| 文章字段与默认值 | [src/content/config.ts](src/content/config.ts) |
| 站点域名和部署路径 | [astro.config.mjs](astro.config.mjs) |

## 发布前检查

```sh
pnpm run check
pnpm run build
pnpm preview
```

构建会将静态网站和 Pagefind 搜索索引写入 `dist/`。在预览中检查文章链接、图片和搜索结果。当前站点地址是 [https://blog.mindlab.top/](https://blog.mindlab.top/)，首次上线前请核对个人资料和示例文章。

推送到 `main` 后，GitHub Actions 会运行三个工作流。[Build blog](https://github.com/Treasoni/blog/actions/workflows/blog.yml) 在[中文搜索测试](docs/README.zh-CN.md#复现中文搜索测试)通过后上传 `blog-dist`，再自动下载、解压、[校验网页包](docs/README.zh-CN.md#上传后的自动校验)并复测搜索。上传后的验证失败时，工作流会自动清理本次上传的包。请使用成功运行的网页包，保留期为 14 天。服务器部署需要单独完成。

## 主题与许可

博客基于 [saicaca/Fuwari](https://github.com/saicaca/fuwari) 搭建，主题代码沿用 [MIT 许可证](LICENSE)。
