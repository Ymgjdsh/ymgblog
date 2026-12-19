# YMgjdsh 的个人博客

这里记录我的学习笔记、技术折腾和日常。博客采用 Astro 和 [Shirone 主题](https://github.com/LyraVoid/Shirone)，托管在 GitHub Pages。

[访问博客](https://ymgjdsh.github.io/ymgblog/) · [文章归档](https://ymgjdsh.github.io/ymgblog/archive/) · [部署记录](https://github.com/Ymgjdsh/ymgblog/actions/workflows/deploy.yml)

## 发布新文章

在 `src/content/blog/` 新建 Markdown 文件，例如 `hello-blog.md`。文件名会成为链接的一部分，建议用英文小写和连字符。

```markdown
---
title: "我的第一篇新文章"
description: "一句话介绍这篇文章"
published: "2026-12-19"
---

从这里开始写正文。
```

把 `published` 改成实际发布日期，格式为 `YYYY-MM-DD`。提交到 `main` 后，GitHub Actions 会自动构建并部署。等部署记录显示成功，就可以在首页或归档里找到新文章。示例文章的地址是 `https://ymgjdsh.github.io/ymgblog/blog/hello-blog/`。

可以在 GitHub 仓库的 `src/content/blog/` 目录用 **Add file → Create new file** 写文章，再提交到 `main`。如果在本地写，保存后在仓库目录运行以下命令：

```powershell
git add src/content/blog/hello-blog.md
git commit -m "发布新文章"
git push origin main
```

## 本地预览

使用 Node.js 26.13.0 和 pnpm 11.28.2。在仓库目录安装依赖并启动预览：

```powershell
pnpm install
pnpm exec astro dev --background
```

打开 [本地预览](http://localhost:4321/)。使用 `pnpm exec astro dev stop` 停止预览。
