export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type CardItem = {
  title: string;
  body: string;
  meta?: string;
};

export const siteContent = {
  meta: {
    title: "神山まるごと高専 | Y2K School Intro",
    description:
      "神山まるごと高専の魅力を、ネオンクロームとサイバーグリッチの世界観で紹介する1ページサイト。",
  },
  nav: [
    { label: "概要", href: "#about" },
    { label: "学び", href: "#features" },
    { label: "環境", href: "#location" },
    { label: "学生生活", href: "#life" },
    { label: "入学案内", href: "#admission" },
  ] satisfies LinkItem[],
  hero: {
    eyebrow: "KAMIYAMA MARUGOTO KOSEN / FUTURE CRAFTED IN TOKUSHIMA",
    title: "神山まるごと高専",
    lead:
      "技術と創造性を横断しながら、地域と世界の両方を視野に入れて学ぶ。その空気感を、まずはこの1ページで感じてもらうための紹介サイトです。",
    supporting:
      "正式な学校資料や写真は後日差し替え予定です。現在はページ構成と世界観を優先した仮掲載版として公開しています。",
    primaryCta: { label: "入学案内を見る", href: "#admission" },
    secondaryCta: { label: "学びの特徴へ", href: "#features" },
  },
  stats: [
    {
      title: "Project Native",
      body: "手を動かす学びを中心に、複数領域を横断して形にする体験を想定した紹介枠です。",
      meta: "LEARN BY BUILDING",
    },
    {
      title: "Local x Global",
      body: "神山という土地の文脈を感じながら、外へ開いた視点も持てる学校像を表現します。",
      meta: "TOKUSHIMA / WORLD",
    },
    {
      title: "Future Interface",
      body: "Y2Kの未来感を借りて、次の学び方を思わせるビジュアルと情報設計に整えます。",
      meta: "2000s VISION",
    },
  ] satisfies CardItem[],
  features: [
    {
      title: "境界をまたぐカリキュラム",
      body: "デザイン、テクノロジー、起業家精神などを分断せず、問いから逆算して学びを組み立てるイメージで紹介します。",
      meta: "CROSS DISCIPLINE",
    },
    {
      title: "つくることで理解する",
      body: "座学だけでなく、プロトタイプや発表を通じて考えを磨く学校として見せる構成です。",
      meta: "PROTOTYPE FIRST",
    },
    {
      title: "地域との接続",
      body: "学びが教室で閉じず、神山の風景や人との関わりに接続していく雰囲気を言葉で伝えます。",
      meta: "COMMUNITY LINK",
    },
  ] satisfies CardItem[],
  location: {
    title: "徳島・神山町という環境ごと学ぶ",
    description:
      "山や川の気配、町のサイズ感、都市と違う時間の流れ。そうした要素そのものを、学びの背景ではなく構成要素として捉えるための紹介エリアです。",
    points: [
      "自然と生活圏が近く、日々の視界そのものに変化がある。",
      "地域のプロジェクトや人との接点を持ちやすい。",
      "集中と余白の両方を感じられる環境として印象づける。",
    ],
    panelLabel: "ENVIRONMENT SIGNAL",
  },
  studentLife: {
    title: "学生生活は、学びの外側まで連続する",
    description:
      "授業時間だけで完結せず、日常の会話や挑戦や寄り道まで含めて学校体験になる。そんな温度感を、少し未来的な質感のカードUIで見せます。",
    cards: [
      {
        title: "日々の対話",
        body: "少人数だからこそ生まれる密度や、互いの試行錯誤が見えやすい雰囲気を表現します。",
      },
      {
        title: "寮や拠点の時間",
        body: "生活の延長線上でアイデアが育つような、余白のある学校生活を仮の言葉で組みます。",
      },
      {
        title: "発表と共有",
        body: "学内外に向けてアウトプットする場がある学校として、前向きな緊張感を伝えます。",
      },
    ] satisfies CardItem[],
  },
  news: [
    {
      title: "Open Campus Preview",
      body: "見学や体験の入り口になるイベント情報がここに入る想定です。現在はデザイン確認用の仮カードです。",
      meta: "2026 SPRING",
    },
    {
      title: "Student Project Showcase",
      body: "制作物や取り組みの紹介枠です。将来的には外部記事やアーカイブへの導線に差し替えできます。",
      meta: "WORK IN PROGRESS",
    },
    {
      title: "Community Collaboration",
      body: "地域との接続を感じさせるニュースをまとめる枠として用意しています。",
      meta: "LOCAL SIGNAL",
    },
  ] satisfies CardItem[],
  admission: {
    title: "入学案内は後から正式情報へ差し替え可能",
    body:
      "募集要項や説明会ページのURLが確定したら、この導線を差し替えるだけで案内セクションを更新できます。現時点では公開導線の見た目と配置を先に整えています。",
    links: [
      {
        label: "募集情報リンク枠",
        href: "https://example.com/admission",
        external: true,
      },
      {
        label: "説明会リンク枠",
        href: "https://example.com/event",
        external: true,
      },
    ] satisfies LinkItem[],
  },
  footer: {
    note: "このページの文章とビジュアルは仮構成です。正式情報の公開時に内容を差し替えてご利用ください。",
  },
};