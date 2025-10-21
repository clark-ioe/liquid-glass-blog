---
title: '欢迎使用 LiquidGlass 博客'
excerpt: '一个优雅的、响应式的博客模板，支持多语言。'
date: '2025-10-21'
category: 'Tutorial'
tags: ['欢迎', '指南', 'nextjs']
featured: true
author: 'Clark'
status: 'published'
---

## 概述

欢迎使用 LiquidGlass 博客！这是一个基于 Next.js 14、TypeScript 和 Tailwind CSS 构建的现代化博客模板。

## 主要特性

- ✨ 现代化设计，采用玻璃态效果
- 🌍 完整的多语言支持
- 📱 完全响应式设计
- 🎨 深色/浅色主题切换
- ⚡ 极速性能优化
- 🔍 内置搜索功能
- 📝 Markdown 支持

## 快速开始

### 安装依赖

```bash
pnpm install
# 或
npm install
```

### 启动开发服务器

```bash
pnpm dev
# 或
npm run dev
```

在浏览器中打开 `http://localhost:3000` 查看效果。

## 多语言支持

本博客支持多语言内容发布。只需在文章的 frontmatter 中添加 `language` 字段：

```yaml
---
title: '你的文章标题'
---
```

支持的语言代码：

- `en` - English
- `zh` - 中文
- `ja` - 日本語
- `es` - Español
- `fr` - Français
- `de` - Deutsch

## 项目结构

```text
src/
  app/           # App Router 页面
  components/    # 可复用组件
  lib/           # 工具函数和配置
  types/         # TypeScript 类型
content/
  posts/         # Markdown 文章
public/          # 静态资源
```

## 配置

### 设置默认语言

在项目根目录创建 `.env.local` 文件：

```bash
NEXT_PUBLIC_DEFAULT_LANGUAGE=zh
```

### 自定义网站配置

编辑 `src/lib/site-config.ts` 来自定义网站设置。

## 下一步

- 在 `content/posts/` 目录添加你的文章
- 自定义网站配置
- 部署到 Vercel

祝你使用愉快！
