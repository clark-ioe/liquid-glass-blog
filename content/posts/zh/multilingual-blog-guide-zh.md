---
title: '多语言博客完整指南'
excerpt: '学习如何在你的博客中创建和管理多语言内容。'
date: '2025-10-21'
category: 'Documentation'
tags: ['多语言', 'i18n', '指南']
featured: false
author: 'Clark'
status: 'published'
---

## 多语言内容管理

LiquidGlass 博客提供了强大的多语言支持，让你可以为不同语言的读者创建专属内容。

## 如何创建多语言文章

### 1. 在 Frontmatter 中指定语言

在每篇文章的 YAML frontmatter 中添加 `language` 字段：

```yaml
---
title: '你的文章标题'
excerpt: '文章摘要'
date: '2025-10-21'
category: 'Tutorial'
tags: ['标签1', '标签2']
---
```

### 2. 支持的语言

目前支持以下语言：

| 语言代码 | 语言名称 | 原生名称 |
| -------- | -------- | -------- |
| `en`     | English  | English  |
| `zh`     | Chinese  | 中文     |
| `ja`     | Japanese | 日本語   |
| `es`     | Spanish  | Español  |
| `fr`     | French   | Français |
| `de`     | German   | Deutsch  |

### 3. 文件命名建议

为了更好地组织多语言内容，建议使用以下命名约定：

- 英文文章：`article-name.md`
- 中文文章：`article-name-zh.md`
- 日文文章：`article-name-ja.md`
- 其他语言：`article-name-{lang}.md`

## 语言切换行为

### 自动过滤

- 用户选择语言后，博客会自动只显示该语言的文章
- 如果文章没有设置 `language` 字段，它会在所有语言下显示（向后兼容）

### 默认语言设置

你可以通过环境变量设置默认语言：

```bash
# .env.local
NEXT_PUBLIC_DEFAULT_LANGUAGE=zh
```

如果没有设置环境变量，系统会按以下顺序选择语言：

1. 用户之前选择的语言（保存在 localStorage）
2. 浏览器语言
3. 默认英语

## 最佳实践

### 1. 保持文章结构一致

为不同语言版本保持相似的文章结构：

```
content/posts/
  ├── getting-started.md        (英文)
  ├── getting-started-zh.md     (中文)
  ├── getting-started-ja.md     (日文)
  ├── advanced-guide.md         (英文)
  └── advanced-guide-zh.md      (中文)
```

### 2. 使用合适的 slug

每篇文章的 slug 是从文件名生成的，所以：

- 英文文章使用英文 slug
- 其他语言可以在文件名中包含语言代码

### 3. 分类和标签

- 分类（Category）可以使用英文，UI 会自动翻译
- 标签（Tags）建议使用对应语言

### 4. 图片和资源

图片和其他资源可以在不同语言版本之间共享，放在 `public/images/` 目录下。

## UI 元素翻译

所有 UI 元素（导航、按钮、标签等）都会根据选择的语言自动翻译。翻译文件位于：

```
src/lib/i18n/translations.ts
```

## SEO 考虑

每篇文章的语言设置会：

- 自动设置 HTML `lang` 属性
- 在 sitemap 中正确标记
- 帮助搜索引擎识别内容语言

## 示例：创建中英双语文章

### 英文版本 (getting-started.md)

```markdown
---
title: 'Getting Started'
excerpt: 'Learn how to use this blog template'
date: '2025-10-21'
category: 'Tutorial'
tags: ['setup', 'guide']
---

Welcome to our blog!
```

### 中文版本 (getting-started-zh.md)

```markdown
---
title: '入门指南'
excerpt: '学习如何使用这个博客模板'
date: '2025-10-21'
category: 'Tutorial'
tags: ['设置', '指南']
---

欢迎来到我们的博客！
```

## 故障排查

### 文章没有显示？

1. 检查 `language` 字段是否正确
2. 确认文件扩展名是 `.md`
3. 验证 frontmatter 格式是否正确

### 语言切换不工作？

1. 清除浏览器缓存和 localStorage
2. 检查是否有多篇文章具有相同的 slug
3. 确认环境变量设置正确

## 总结

通过使用 `language` 字段，你可以轻松地为不同语言的读者创建专属内容，提供更好的阅读体验。

祝你创作愉快！
