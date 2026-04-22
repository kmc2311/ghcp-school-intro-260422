# プロジェクト ガイドライン

このリポジトリは **日本人チームが管理**します。
コード・PR・コードレビュー・Issue・コミットメッセージを含む **あらゆるコミュニケーションは日本語** で行ってください。

## 技術スタック

- **フレームワーク**: [Astro](https://docs.astro.build/)
- **スタイリング**: Tailwind CSS
- **テスト**: Playwright (E2E)
- **ホスティング**: GitHub Pages
- **ランタイム**: Node.js 22 (devcontainer: `mcr.microsoft.com/devcontainers/javascript-node:1-22-bookworm`)

## ビルド・開発コマンド

```bash
npm ci           # 依存関係のインストール（devcontainer の postCreateCommand でも実行される）
npm run dev      # 開発サーバー起動（http://localhost:4321）
npm run build    # 本番ビルド
npm run preview  # ビルド結果のプレビュー
npm test         # Playwright によるE2Eテスト実行
```

## アーキテクチャ

- `src/pages/` — ページコンポーネント（`.astro` ファイル）
- `src/components/` — 再利用可能なUIコンポーネント
- `src/layouts/` — レイアウトコンポーネント
- `public/` — 静的アセット（画像・フォントなど）
- `tests/` — Playwright E2Eテスト

## コーディング規約

- Astro コンポーネントのスタイリングは Tailwind CSS のユーティリティクラスを優先する
- コンポーネント名はパスカルケース（`MyComponent.astro`）
- 新機能には必ず Playwright のテストを追加する

## PR・コードレビュー

- PR タイトル・説明・コメントはすべて **日本語**で記述する
- レビューコメントも日本語で行う
- PR には変更の目的・影響範囲を明記する
