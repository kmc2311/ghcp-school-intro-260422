# Design

## Scope And Strategy

- 入力プロンプト: `.github/prompts/spec-from-open-prompt.prompt.md`
- 対象機能: 神山まるごと高専の1ページ紹介サイト
- 実行戦略: Confidence Scoreが高いため、PoCを挟まずに本実装前提の設計とする

## Architecture

Astroによる静的サイトとして実装し、1つのトップページを複数の再利用可能コンポーネントで構成する。文言やリンクはデータ定義ファイルに集約し、ページ本体は構造と見た目に集中させる。スタイリングはTailwind CSSとグローバルCSSを併用し、Y2K表現に必要な背景演出、グロー、クローム風タイポグラフィをグローバルCSSで補完する。

## Site Structure

- `src/pages/index.astro`: トップページ。
- `src/layouts/BaseLayout.astro`: HTML骨格、メタ情報、全体背景。
- `src/components/*.astro`: Hero、各情報セクション、CTAなど。
- `src/data/siteContent.ts`: 仮文言、リンク、カード情報を集約。
- `src/styles/global.css`: Tailwind読み込み、テーマ変数、共通装飾。
- `.github/workflows/deploy.yml`: GitHub Pagesデプロイ。
- `tests/home.spec.ts`: E2Eテスト。

## Data Flow

1. 運営者が `src/data/siteContent.ts` に仮文言、リンク、カード情報を定義する。
2. `src/pages/index.astro` が `siteContent` を読み込み、各セクションコンポーネントへ必要なデータをpropsとして受け渡す。
3. 各コンポーネントが静的HTMLを生成し、`BaseLayout.astro` がメタ情報と全体レイアウトを付与する。
4. `src/styles/global.css` とTailwind CSSが装飾とレスポンシブレイアウトを適用する。
5. `npm run build` により静的ファイルを生成し、GitHub Actionsが `dist/` をGitHub Pagesへ配信する。

```mermaid
flowchart LR
	A[src/data/siteContent.ts] --> B[src/pages/index.astro]
	B --> C[Hero / Section Components]
	C --> D[BaseLayout.astro]
	D --> E[Static HTML + CSS]
	E --> F[dist/]
	F --> G[GitHub Pages]
```

## Section Flow

1. Hero
2. Quick Facts
3. 学びの特徴
4. 所在地と周辺環境
5. 学生生活
6. ニュースと実績
7. 入学案内CTA

## Design Principles

- メタリックな見出しとネオンの縁取りでY2K感を演出する。
- 背景は単色を避け、グラデーション、グリッド、疑似ノイズを重ねる。
- 本文は読みやすい太さとコントラストを優先する。
- カードUIは半透明パネルと発光ボーダーで統一する。
- 装飾アニメーションは軽量なフェード、グロー、背景シフトに限定する。

## Data Model

`siteContent` オブジェクトで以下を管理する。

- `hero`: タイトル、リード、CTA、サブテキスト
- `stats`: 学校の特徴を短く示す指標カード
- `features`: 学びの特徴カード配列
- `location`: 地域紹介テキスト、ポイント配列
- `studentLife`: 学生生活カード配列
- `news`: 仮ニュースカード配列
- `admission`: 導線説明、リンク情報

### Interface Summary

```ts
type LinkItem = {
	label: string;
	href: string;
	external?: boolean;
};

type CardItem = {
	title: string;
	body: string;
	meta?: string;
};

type SiteContent = {
	meta: {
		title: string;
		description: string;
	};
	nav: LinkItem[];
	hero: {
		eyebrow: string;
		title: string;
		lead: string;
		supporting: string;
		primaryCta: LinkItem;
		secondaryCta: LinkItem;
	};
	stats: CardItem[];
	features: CardItem[];
	location: {
		title: string;
		description: string;
		points: string[];
		panelLabel: string;
	};
	studentLife: {
		title: string;
		description: string;
		cards: CardItem[];
	};
	news: CardItem[];
	admission: {
		title: string;
		body: string;
		links: LinkItem[];
	};
	footer: {
		note: string;
	};
};
```

## Component Interfaces

- `HeroSection.astro`: ヒーロー文言、CTA、ページ内ナビゲーションを受け取りファーストビューを描画する。
- `QuickFactsSection.astro`: 要点カード配列を受け取り3列の概要表示を描画する。
- `FeatureSection.astro`: セクション見出しと特徴カード配列を受け取り学びの特徴を表示する。
- `LocationSection.astro`: 説明文、箇条書きポイント、補助パネルラベルを受け取り地域情報を表示する。
- `StudentLifeSection.astro`: 学生生活カード配列を受け取り3枚の生活イメージを表示する。
- `NewsSection.astro`: ニュースカード配列を受け取り差し込み更新枠を表示する。
- `AdmissionSection.astro`: 導線説明と外部リンク配列を受け取り入学案内エリアを描画する。
- `SiteFooter.astro`: 仮構成の補足注記を表示する。

## GitHub Pages Strategy

- `output: "static"` を指定する。
- `site` は `https://kmc2311.github.io` を指定する。
- `base` は `/ghcp-school-intro-260422` を指定する。
- Actionsでは `npm ci`、`npm run build`、`actions/upload-pages-artifact`、`actions/deploy-pages` を使用する。

## Error Matrix

| Condition | Handling |
| --- | --- |
| 正式画像が未提供 | グラデーションとプレースホルダーパネルを表示する |
| 外部リンク未確定 | ダミーURLまたは補足文付きボタンを表示する |
| `base` 設定漏れ | `astro.config.mjs` に固定値を定義しREADMEに明記する |
| JavaScript無効 | 主要情報はHTMLとCSSのみで表示を成立させる |
| コンテンツが長文化する | カード、本文、ボタンが折り返しても破綻しない余白と行間を優先する |
| モバイルで横幅不足 | グリッドを単列に落とし、横スクロールを防ぐ |

## Testing Strategy

- Playwrightでトップページの初期表示を検証する。
- 主要見出しと各セクションの存在を検証する。
- CTAリンクと入学案内エリアの表示を検証する。
- モバイルビューポートでもヒーローとCTAが表示されることを検証する。

## Validation Mapping

| 要件群 | 検証方法 |
| --- | --- |
| セクション表示 | Playwrightで各IDセクションの可視性を確認 |
| CTA表示 | PlaywrightでヒーローCTAと入学案内リンクの可視性を確認 |
| GitHub Pages互換 | `astro.config.mjs` の `site` / `base` と `npm run build` の成功を確認 |
| 差し替え容易性 | `src/data/siteContent.ts` に主要文言とリンクが集約されていることをレビューで確認 |

## Open Content Decisions

- 正式な数値実績や具体的な制度説明は後日差し替え前提とする。
- 画像素材はCSS演出とプレースホルダーで代替し、ページ品質を先に成立させる。