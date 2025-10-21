---
title: 'Multilingual Blog Guide'
excerpt: 'Learn how to create and manage multilingual content in your blog.'
date: '2025-10-21'
category: 'Documentation'
tags: ['multilingual', 'i18n', 'guide']
featured: false
author: 'Clark'
status: 'published'
---

## Multilingual Content Management

LiquidGlass Blog provides powerful multilingual support, allowing you to create dedicated content for readers in different languages.

## How to Create Multilingual Articles

### 1. Specify Language in Frontmatter

Add a `language` field in the YAML frontmatter of each article:

```yaml
---
title: 'Your Article Title'
excerpt: 'Article summary'
date: '2025-10-21'
category: 'Tutorial'
tags: ['tag1', 'tag2']
---
```

### 2. Supported Languages

Currently supported languages:

| Language Code | Language Name | Native Name |
| ------------- | ------------- | ----------- |
| `en`          | English       | English     |
| `zh`          | Chinese       | 中文        |
| `ja`          | Japanese      | 日本語      |
| `es`          | Spanish       | Español     |
| `fr`          | French        | Français    |
| `de`          | German        | Deutsch     |

### 3. File Naming Suggestions

For better organization of multilingual content, we recommend the following naming convention:

- English articles: `article-name.md`
- Chinese articles: `article-name-zh.md`
- Japanese articles: `article-name-ja.md`
- Other languages: `article-name-{lang}.md`

## Language Switching Behavior

### Automatic Filtering

- After a user selects a language, the blog automatically displays only articles in that language
- If an article doesn't have a `language` field, it will be shown in all languages (backward compatibility)

### Default Language Settings

You can set the default language via environment variable:

```bash
# .env.local
NEXT_PUBLIC_DEFAULT_LANGUAGE=en
```

If no environment variable is set, the system will select a language in the following order:

1. User's previously selected language (saved in localStorage)
2. Browser language
3. Default to English

## Best Practices

### 1. Keep Article Structure Consistent

Maintain similar article structures for different language versions:

```
content/posts/
  ├── getting-started.md        (English)
  ├── getting-started-zh.md     (Chinese)
  ├── getting-started-ja.md     (Japanese)
  ├── advanced-guide.md         (English)
  └── advanced-guide-zh.md      (Chinese)
```

### 2. Use Appropriate Slugs

Each article's slug is generated from the filename, so:

- Use English slugs for English articles
- Other languages can include language codes in filenames

### 3. Categories and Tags

- Categories can use English, the UI will translate automatically
- Tags should use the corresponding language

### 4. Images and Resources

Images and other resources can be shared between different language versions, placed in the `public/images/` directory.

## UI Element Translation

All UI elements (navigation, buttons, labels, etc.) will be automatically translated based on the selected language. Translation files are located at:

```
src/lib/i18n/translations.ts
```

## SEO Considerations

Each article's language setting will:

- Automatically set the HTML `lang` attribute
- Properly mark content in the sitemap
- Help search engines identify content language

## Example: Creating Bilingual Articles

### English Version (getting-started.md)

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

### Chinese Version (getting-started-zh.md)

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

## Troubleshooting

### Articles Not Showing?

1. Check if the `language` field is correct
2. Confirm the file extension is `.md`
3. Verify frontmatter format is correct

### Language Switching Not Working?

1. Clear browser cache and localStorage
2. Check if multiple articles have the same slug
3. Confirm environment variables are set correctly

## Summary

By using the `language` field, you can easily create dedicated content for readers in different languages, providing a better reading experience.

Happy writing!
