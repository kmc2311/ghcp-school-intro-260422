---
name: github-pages-deploy
description: 'GitHub Pages の構築、Astro の GitHub Pages 向け設定、GitHub Actions デプロイ、公開確認を進める Skill。GitHub Pages を新規構築したい時、Actions で公開したい時、Pages 用設定を点検したい時に使う。'
argument-hint: '対象リポジトリの構成や、やりたいことを指定する'
user-invocable: true
---

# GitHub Pages Deploy

## 目的

GitHub Pages で静的サイトを公開するための構築作業を、確認・設定・デプロイ・検証まで一貫して進めます。

この Skill は特に次のケースで使います。

- GitHub Pages を初めて構築する
- Astro サイトを GitHub Pages に公開する
- GitHub Actions を使った Pages デプロイを追加する
- 公開設定が正しいか点検する

## このリポジトリでの前提

- フレームワークは Astro
- ホスティングは GitHub Pages
- デプロイ方法は GitHub Actions を優先する
- 必要に応じて `site` と `base` の設定を確認する

## 使う前に確認すること

1. リポジトリがユーザーサイトかプロジェクトサイトかを確認する
2. 公開先 URL を確認する
3. 既存の Astro 設定と Actions ワークフローの有無を確認する
4. Pages の公開元を GitHub Actions にする前提か確認する

判定の目安:

- リポジトリ名が `<user>.github.io` ならユーザーサイトの可能性が高い
- それ以外はプロジェクトサイトとして `base` 設定が必要になる可能性が高い

## 手順

### 1. 構成確認

次を確認します。

- `package.json` に Astro のビルドコマンドがあるか
- `astro.config.*` が存在するか
- `.github/workflows/` に Pages 用ワークフローがあるか
- `public/` や `src/pages/` の構成が一般的な Astro 構成か

### 2. 公開 URL を決める

公開 URL に応じて Astro の設定を決めます。

- ユーザーサイト: `https://<user>.github.io/`
- プロジェクトサイト: `https://<user>.github.io/<repo>/`

Astro 設定の原則:

- `site` には本番 URL を設定する
- プロジェクトサイトでは `base` に `/<repo>` を設定する
- ユーザーサイトでは通常 `base` は不要

### 3. Astro 設定を整える

必要に応じて `astro.config.mjs` などに次を設定します。

- `site`
- `base`
- `output: "static"`

変更時は、リンク切れやアセット参照が `base` を前提に正しく解決されるか確認します。

### 4. GitHub Actions ワークフローを整える

GitHub Pages へのデプロイは GitHub Actions を優先します。

ワークフローでは次を満たします。

- 依存関係をインストールする
- Astro をビルドする
- Pages 用 artifact をアップロードする
- GitHub Pages へデプロイする

Actions で確認する点:

- `permissions` に `pages: write` と `id-token: write` があるか
- `actions/configure-pages` を使っているか
- `actions/upload-pages-artifact` を使っているか
- `actions/deploy-pages` を使っているか

### 5. リポジトリ設定を確認する

GitHub 側では Pages の公開元が GitHub Actions になっていることを確認します。

確認項目:

- Settings > Pages が有効
- Build and deployment の Source が GitHub Actions
- 必要ならカスタムドメイン設定が正しい

### 6. 検証する

最低限、次を確認します。

- `npm run build` が成功する
- 主要ページが 200 で表示される
- CSS と画像が欠けていない
- 直リンクや再読込で 404 にならない
- プロジェクトサイトでアセット URL がルート直下を向いていない

## 分岐

### ユーザーサイトの場合

- リポジトリ名が `<user>.github.io` か確認する
- `site` はルート URL を使う
- 通常は `base` を設定しない

### プロジェクトサイトの場合

- `site` は公開先の完全 URL を使う
- `base` は `/<repo>` を設定する
- 画像、CSS、内部リンクが `base` を踏まえているか重点確認する

### 既にワークフローがある場合

- 独自ワークフローと Pages 公式推奨構成との差分を確認する
- artifact の出力先とビルド成果物ディレクトリを確認する
- 不足がなければ全面置換ではなく最小修正に留める

## 完了条件

次を満たしたら完了です。

- Astro の Pages 向け設定が適切
- GitHub Actions でデプロイできる構成になっている
- GitHub Pages の公開元設定が整っている
- ビルドと主要表示確認が通っている

## 参考資料

- [GitHub Pages 公式ドキュメント](./references/github-pages-docs.md)

## この Skill を呼ぶ例

- `/github-pages-deploy Astro サイトを GitHub Pages に公開したい`
- `/github-pages-deploy このリポジトリを GitHub Actions で Pages 配信したい`
- `/github-pages-deploy Pages 用の設定不足を点検して必要なら修正して`