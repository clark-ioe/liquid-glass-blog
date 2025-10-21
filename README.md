# LiquidGlass Blog

A minimal and elegant blog template for Next.js 14 + TypeScript + Tailwind CSS.

- Demo: https://liquid-glass-blog.vercel.app/
- Template: Click “Use this template” on GitHub to bootstrap your own blog

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fclark-ioe%2Fliquid-glass-blog&project-name=liquid-glass-blog&repository-name=liquid-glass-blog&demo-url=https%3A%2F%2Fliquid-glass-blog.vercel.app%2F&env=NEXT_PUBLIC_SITE_URL&envDescription=Public%20site%20URL%20used%20by%20sitemap%20and%20metadata&envLink=https%3A%2F%2Fgithub.com%2Fclark-ioe%2Fliquid-glass-blog%23customize)

## Screenshots

![Home (Light)](public/images/screenshots/screenshot-01.png)
![Home (Dark)](public/images/screenshots/screenshot-06.png)
![Categories (Light)](public/images/screenshots/screenshot-02.png)
![Categories (Dark)](public/images/screenshots/screenshot-07.png)
![Tags (Light)](public/images/screenshots/screenshot-07.png)
![Tags (Dark)](public/images/screenshots/screenshot-08.png)
![About (Light)](public/images/screenshots/screenshot-04.png)
![About (Dark)](public/images/screenshots/screenshot-09.png)
![Search (Light)](public/images/screenshots/screenshot-05.png)
![Search (Dark)](public/images/screenshots/screenshot-10.png)

## Features

- ✨ Clean and responsive UI with dark mode
- 🌍 **Full multilingual support (i18n)** - Create content in multiple languages
- 📝 Markdown posts with syntax highlighting and copy-to-clipboard
- 🎨 Centralized config in `src/lib/site-config.ts`
- 🏷️ Categories/Tags pages, client-side pagination
- 🔍 Built-in search functionality
- 🚀 SEO-ready with Open Graph and Twitter meta
- 💾 Persistent language preference (localStorage + cookies)

## Quick Start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Customize

### Site Settings

- Edit site settings in `src/lib/site-config.ts`
- Update colors and theme in `tailwind.config.js`

### Content

- Add posts under `content/posts/*.md`
- See [Content Structure Guide](CONTENT_STRUCTURE.md)

### Multilingual Content

- Create articles in multiple languages
- Add `language: 'code'` to article frontmatter
- Supported languages: `en`, `zh`, `ja`, `es`, `fr`, `de`
- See [Multilingual Content Guide](MULTILINGUAL_CONTENT_GUIDE.md) for details

### Environment Variables

Create a `.env.local` file (see `.env.example`):

```bash
# Set default language (optional, defaults to 'en')
NEXT_PUBLIC_DEFAULT_LOCALE=en

# Site URL for SEO
NEXT_PUBLIC_SITE_URL=https://your-blog-url.com
```

## Build & Deploy

```bash
pnpm build && pnpm start
```

Deploy to Vercel or your favorite platform.

## License

MIT
