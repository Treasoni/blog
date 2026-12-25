# Treasoni 的个人博客

这里是我写文章、整理笔记和维护个人博客的地方。文章用 Markdown 编写，和配图一起保存在仓库里。网站由 Astro 生成，支持按标签和分类浏览、全文搜索及 RSS 订阅。

[浏览文章](src/content/posts/) · [写作指南](docs/README.zh-CN.md) · [关于页](src/content/spec/about.md)

## 本地预览

建议使用 Node.js 22 和项目指定的 pnpm 9.14.4。在仓库根目录运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的地址，通常是 [localhost:4321](http://localhost:4321)。修改文章后可以直接在浏览器查看效果。

## 写一篇文章

```sh
pnpm new-post my-post/index
```

打开 `src/content/posts/my-post/index.md`，将标题改成文章名，配图放在同一目录。文件夹名会出现在文章网址里，发布后尽量保持不变。

**新文章默认会进入生产构建。** 尚未写完时，将文件开头的 `draft` 改为 `true`。私人笔记和附件请放在仓库根目录的 `drafts/` 或 `private/`，这两个目录已由 [.gitignore](.gitignore) 排除。仅设置 `draft: true` 无法阻止 Git 提交文件。

## 维护站点

| 想修改的内容 | 文件 |
| --- | --- |
| 博客名称、语言、导航、头像和个人简介 | [src/config.ts](src/config.ts) |
| 关于页正文 | [src/content/spec/about.md](src/content/spec/about.md) |
| 文章字段与默认值 | [src/content/config.ts](src/content/config.ts) |
| 站点域名和部署路径 | [astro.config.mjs](astro.config.mjs) |

## 发布前检查

```sh
pnpm check
pnpm build
pnpm preview
```

构建会将静态网站和 Pagefind 搜索索引写入 `dist/`。在预览中检查文章链接、图片和搜索结果。首次上线前，记得用实际域名替换配置里的示例地址，并核对个人资料和示例文章。

## 主题与许可

博客基于 [saicaca/Fuwari](https://github.com/saicaca/fuwari) 搭建，主题代码沿用 [MIT 许可证](LICENSE)。
