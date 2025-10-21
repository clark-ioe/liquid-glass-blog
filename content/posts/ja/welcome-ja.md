---
title: 'LiquidGlass ブログへようこそ'
excerpt: 'エレガントでレスポンシブな多言語対応ブログテンプレート。'
date: '2025-10-21'
category: 'Tutorial'
tags: ['ようこそ', 'ガイド', 'nextjs']
featured: true
author: 'Clark'
status: 'published'
---

## 概要

LiquidGlass ブログへようこそ！これは Next.js 14、TypeScript、Tailwind CSS で構築されたモダンなブログテンプレートです。

## 主な機能

- ✨ グラスモーフィズム効果を使用したモダンなデザイン
- 🌍 完全な多言語サポート
- 📱 フルレスポンシブデザイン
- 🎨 ダーク/ライトテーマの切り替え
- ⚡ 高速パフォーマンス最適化
- 🔍 組み込み検索機能
- 📝 Markdown サポート

## クイックスタート

### 依存関係のインストール

```bash
pnpm install
# または
npm install
```

### 開発サーバーの起動

```bash
pnpm dev
# または
npm run dev
```

ブラウザで `http://localhost:3000` を開いて確認してください。

## 多言語サポート

このブログは多言語コンテンツの公開をサポートしています。記事の frontmatter に `language` フィールドを追加するだけです：

```yaml
---
title: 'あなたの記事タイトル'
---
```

サポートされている言語コード：

- `en` - English
- `zh` - 中文
- `ja` - 日本語
- `es` - Español
- `fr` - Français
- `de` - Deutsch

## プロジェクト構造

```text
src/
  app/           # App Router ページ
  components/    # 再利用可能なコンポーネント
  lib/           # ユーティリティと設定
  types/         # TypeScript 型
content/
  posts/         # Markdown 記事
public/          # 静的アセット
```

## 設定

### デフォルト言語の設定

プロジェクトのルートに `.env.local` ファイルを作成：

```bash
NEXT_PUBLIC_DEFAULT_LANGUAGE=ja
```

### ウェブサイト設定のカスタマイズ

`src/lib/site-config.ts` を編集してウェブサイト設定をカスタマイズします。

## 次のステップ

- `content/posts/` ディレクトリに記事を追加
- ウェブサイト設定をカスタマイズ
- Vercel にデプロイ

お楽しみください！
