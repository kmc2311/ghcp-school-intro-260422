# 神山まるごと高専 紹介ページ

Astro と Tailwind CSS で構築した、神山まるごと高専の1ページ紹介サイトです。ネオンクロームとサイバーグリッチを基調にした Y2K デザインで、GitHub Pages のプロジェクトサイトとして公開できるよう構成しています。

## 構成

- 1ページ完結のランディングページ
- Astro による静的サイト生成
- Tailwind CSS ベースのスタイリング
- Playwright による E2E テスト
- GitHub Actions による GitHub Pages デプロイ

## 主な掲載内容

- 学校概要
- 学びの特徴
- 所在地と周辺環境
- 学生生活
- ニュースと実績
- 入学案内導線

現時点では正式素材未提供を想定し、文言とリンクは仮配置です。後から差し替えやすいよう、主要コンテンツは [src/data/siteContent.ts](src/data/siteContent.ts) に集約しています。

## セットアップ

```bash
npm ci
```

## 開発

```bash
npm run dev
```

開発サーバーは通常、次のURLで確認できます。

- `http://localhost:4321/ghcp-school-intro-260422`

## ビルド

```bash
npm run build
```

静的ファイルは `dist/` に出力されます。

## テスト

```bash
npm test
```

初回のみ Playwright のブラウザが必要な場合は、次を実行してください。

```bash
npx playwright install --with-deps chromium
```

## GitHub Pages

このリポジトリはプロジェクトサイト前提で設定しています。

- 公開URL想定: `https://kmc2311.github.io/ghcp-school-intro-260422/`
- `astro.config.mjs` に `site` と `base` を設定済み
- [.github/workflows/deploy.yml](.github/workflows/deploy.yml) に Pages デプロイワークフローを定義済み

GitHub 側では、Pages の公開元を GitHub Actions に設定してください。

## 主要ファイル

- [src/pages/index.astro](src/pages/index.astro): トップページ
- [src/layouts/BaseLayout.astro](src/layouts/BaseLayout.astro): 全体レイアウト
- [src/data/siteContent.ts](src/data/siteContent.ts): 仮文言とリンク設定
- [src/styles/global.css](src/styles/global.css): Y2K テーマのグローバルスタイル
- [tests/home.spec.ts](tests/home.spec.ts): E2E テスト
- [.github/workflows/deploy.yml](.github/workflows/deploy.yml): Pages デプロイ設定