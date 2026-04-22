# Requirements

## Source

- 入力プロンプト: `.github/prompts/spec-from-open-prompt.prompt.md`
- 対象コンテキスト: このリポジトリで管理している神山まるごと高専の1ページ紹介サイト
- 更新方針: 既存Specを維持しつつ、曖昧だった前提・制約・検証条件を差分で補強する

## Overview

神山まるごと高専の魅力を伝える1ページ完結の紹介サイトをAstroで構築し、GitHub Pagesのプロジェクトサイトとして公開する。公開初期段階では仮文言とプレースホルダー画像で成立する構造を採用し、正式な学校情報やビジュアル素材が揃った時点で差し替えやすいことを重視する。

## Assumptions

- 現時点では正式な学校資料、確定した導線URL、写真素材は未提供である。
- この反復では、トップページのみを対象にし、複数ページ構成やCMS導入は扱わない。
- GitHub Pagesはプロジェクトサイトとして運用し、公開URLは `https://kmc2311.github.io/ghcp-school-intro-260422/` を想定する。
- コンテンツ差し替えの主経路は `src/data/siteContent.ts` の編集とする。

## User Stories

- 受験を検討している閲覧者として、学校の特徴を短時間で把握したい。
- 保護者として、学びの内容や地域環境を分かりやすく確認したい。
- 運営者として、正式情報が届いた後に文言やリンクを差し替えやすい紹介ページにしたい。
- 開発者として、GitHub Pages上で安定公開できる静的サイトにしたい。

## Functional Requirements

1. WHEN 利用者がトップページへアクセスする THEN THE SYSTEM SHALL ヒーローセクションに学校名、短い紹介文、主要CTAを表示する。
2. WHEN 利用者がページをスクロールする THEN THE SYSTEM SHALL 学校概要、学びの特徴、所在地と周辺環境、学生生活、ニュースと実績、入学案内の各セクションを順に表示する。
3. WHEN 運営者が正式情報をまだ持っていない THEN THE SYSTEM SHALL 仮文言とプレースホルダー画像でページ全体が成立するように表示する。
4. WHEN 運営者が後日コンテンツを更新する THEN THE SYSTEM SHALL 集約されたデータ定義を編集するだけで主要文言とリンクを差し替えられる構造を提供する。
5. WHEN 利用者が入学案内エリアを見る THEN THE SYSTEM SHALL 外部リンク枠を視認できる形で表示する。
6. IF 入学案内リンクが未確定 THEN THE SYSTEM SHALL プレースホルダーリンクまたは無効化された導線を、見た目を崩さずに表示する。
7. WHEN 利用者がモバイル端末から閲覧する THEN THE SYSTEM SHALL 主要見出し、本文、CTAが横スクロールなしで読めるレスポンシブレイアウトを表示する。
8. WHEN 利用者がデスクトップで閲覧する THEN THE SYSTEM SHALL Y2Kデザイン要素を維持しつつ、情報を段組みで読みやすく表示する。
9. WHEN サイトをビルドする THEN THE SYSTEM SHALL GitHub Pagesのプロジェクトサイト配下で正しく動作するアセットURLと内部リンクを生成する。
10. WHEN GitHub Actionsがデプロイを実行する THEN THE SYSTEM SHALL 静的ビルド成果物をGitHub Pagesへ公開できること。
11. WHEN 自動テストを実行する THEN THE SYSTEM SHALL 主要セクションとCTAの表示をPlaywrightで検証できること。
12. WHEN 運営者がニュースや実績を更新する THEN THE SYSTEM SHALL ニュースセクションのカード内容をデータ定義の差し替えだけで更新できること。
13. WHEN 利用者がページ下部まで到達する THEN THE SYSTEM SHALL 仮構成であることと差し替え前提を示す補足注記を表示する。
14. IF JavaScriptが利用できない環境で閲覧される THEN THE SYSTEM SHALL 主要見出し、本文、CTA、外部リンクをHTMLとCSSのみで読める状態に保つこと。

## Non-Functional Requirements

1. THE SYSTEM SHALL Astroの静的出力を使用する。
2. THE SYSTEM SHALL Tailwind CSSを優先してスタイリングを実装する。
3. THE SYSTEM SHALL 日本語の紹介文を前提とした余白と行間を確保する。
4. THE SYSTEM SHALL ネオンクロームとサイバーグリッチを基調にしたY2K表現を採用する。
5. THE SYSTEM SHALL 装飾表現よりも本文の可読性を優先する。
6. THE SYSTEM SHALL JavaScriptがなくても主要情報を読める静的ページとして成立する。
7. THE SYSTEM SHALL 文言やリンクの更新箇所を集約し、運営者が複数コンポーネントを横断して編集しなくても済む構造を維持する。
8. THE SYSTEM SHALL モバイルファーストで実装しつつ、デスクトップでは視線誘導しやすい段組みと余白を確保する。
9. THE SYSTEM SHALL Playwrightによる主要UI検証を継続可能な形で保つ。

## Dependencies And Constraints

### Dependencies

- Astroによる静的サイト生成
- Tailwind CSSによるユーティリティベースのスタイリング
- PlaywrightによるE2Eテスト
- GitHub ActionsとGitHub Pagesによる公開基盤

### Constraints

- 初回実装は1ページ構成に限定する。
- CMS、問い合わせフォーム、複数ページ化は対象外とする。
- 正式な学校資料や画像素材は未提供のため、仮配置前提で進める。
- 公開先は `https://kmc2311.github.io/ghcp-school-intro-260422/` を想定する。

## Edge Cases

| 条件 | 要求される挙動 |
| --- | --- |
| 入学案内リンクが未確定 | ダミーURLまたは仮リンク表示で見た目を崩さず、導線位置を維持する |
| 画像素材が未提供 | CSSベースの背景演出と装飾パネルで視覚密度を確保する |
| GitHub Pagesの `base` が必要 | ビルド時にプロジェクトサイト配下のアセットURLが正しく生成される |
| モバイル幅が狭い | 横スクロールを発生させず、CTAと主要見出しをファーストビュー内で読める |
| JavaScript無効 | 主要セクションとリンクの閲覧・遷移が維持される |

## Acceptance Criteria

- トップページに7つの主要セクションが表示される。
- ファーストビューに学校名、紹介文、CTAが表示される。
- モバイル幅とデスクトップ幅でレイアウト破綻がない。
- 仮文言およびプレースホルダー画像が自然に表示される。
- GitHub Pages向けの `site` と `base` を考慮したビルドが成功する。
- GitHub ActionsによるPagesデプロイワークフローが存在する。
- Playwrightテストがトップページの主要表示を検証する。
- フッターまたは末尾注記で仮構成である旨が示される。
- コンテンツ更新時に `src/data/siteContent.ts` の変更だけで主要文言とリンク差し替えが可能である。

## Confidence

- Confidence Score: 92%
- 理由: 対象画面が単一ページで、実装済みの構成・データモデル・テスト基盤を確認できているため要件の不確実性は低い。一方で正式コンテンツ未確定のため、差し替え運用に関する前提は継続的な見直し余地がある。