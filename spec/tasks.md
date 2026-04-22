# Tasks

- [x] 1. 既存実装と関連文書を棚卸しする
  - 成果物: 対象ページ、データ定義、テスト、GitHub Pages設定の把握
  - 依存: なし

- [x] 2. 要件をEARS形式で整理する
  - 成果物: 機能要件、非機能要件、受け入れ条件、制約、前提
  - 依存: 1

- [x] 3. 設計方針とデータフローを定義する
  - 成果物: アーキテクチャ、データモデル、インターフェース、エラーマトリクス
  - 依存: 1, 2

- [x] 4. Astroプロジェクトの基盤を構築する
  - 成果物: `package.json`、`astro.config.mjs`、`src/` 配下の基本構成
  - 依存: 3

- [x] 5. スタイリング基盤を整える
  - 成果物: Tailwind設定、グローバルCSS、テーマ変数
  - 依存: 4

- [x] 6. コンテンツデータを集約する
  - 成果物: `src/data/siteContent.ts` の文言、リンク、カードデータ定義
  - 依存: 4

- [x] 7. レイアウトと共通コンポーネントを実装する
  - 成果物: `BaseLayout.astro`、`SectionHeading.astro`、共通表示部品
  - 依存: 5, 6

- [x] 8. トップページの各セクションを実装する
  - 成果物: Hero、Quick Facts、Features、Location、Student Life、News、Admission、Footer
  - 依存: 6, 7

- [x] 9. GitHub Pages向け設定を追加する
  - 成果物: `site` / `base` 設定、Pages Actionsワークフロー
  - 依存: 4

- [x] 10. READMEと運用説明を更新する
  - 成果物: セットアップ手順、ビルド方法、公開方針
  - 依存: 9

- [x] 11. Playwrightテストを追加する
  - 成果物: `tests/home.spec.ts` による主要表示検証
  - 依存: 8

- [x] 12. ビルドとテストで検証する
  - 成果物: `npm run build` と `npm test` の成功
  - 依存: 9, 11

- [x] 13. Specを現状実装に合わせて補強する
  - 成果物: 前提、信頼度、データフロー、インターフェース、検証マッピングを反映した `spec/` 一式
  - 依存: 1, 2, 3, 12