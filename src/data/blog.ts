/**
 * Blog article store.
 *
 * Articles live here rather than in `text.json` because they carry structure
 * (slug, category, date, body blocks) rather than page copy, and because the
 * category union below is what keeps the filter, the cards and the article
 * route in sync at compile time.
 *
 * ── SAMPLE CONTENT ──────────────────────────────────────────────────────────
 * Every entry currently carries `sample: true`. Nothing here is published
 * FinVibe research. Two rules follow from that flag and are enforced in code:
 *
 *   1. `BlogPosting` structured data is NOT emitted for sample entries, so no
 *      search engine or AI system is told an article exists that does not.
 *   2. The blog surfaces a visible notice while any sample entry is present.
 *
 * Both disappear on their own once entries are switched to `sample: false`.
 *
 * No factual claim below is invented: the statements are drawn from copy that
 * already ships in `src/data/text.json` (the MetaTrader 5 platform page and the
 * home page markets section). `author` is the company itself — no individual is
 * credited, because no real byline exists yet.
 */

export const BLOG_CATEGORIES = [
  'Market Insights',
  'Trading',
  'Forex',
  'Metals',
  'Commodities',
  'MT5',
  'Education',
  'Company Updates',
] as const

export type BlogCategory = (typeof BLOG_CATEGORIES)[number]

/** Filter value covering every category. Not a category an article can carry. */
export const ALL_CATEGORIES = 'All' as const

export type CategoryFilter = typeof ALL_CATEGORIES | BlogCategory

/** A paragraph or subheading in an article body. */
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }

export interface Article {
  slug: string
  title: string
  excerpt: string
  category: BlogCategory
  /** ISO `YYYY-MM-DD`. Rendered inside a <time dateTime> element. */
  date: string
  /**
   * Path under /public. `null` renders the branded placeholder instead, which
   * is why no article ever ships with invented alt text.
   */
  image: string | null
  /** Required whenever `image` is set — describes what the image shows. */
  imageAlt?: string
  author: string
  featured?: boolean
  /** True while the entry is placeholder content. See the note above. */
  sample?: boolean
  content: ArticleBlock[]
}

export const articles: Article[] = [
  {
    slug: 'what-metatrader-5-offers-traders',
    title: 'What MetaTrader 5 Offers Traders',
    excerpt:
      'A plain look at the terminal FinVibe Capital runs on — order types, charting depth, automation and the devices it works across.',
    category: 'MT5',
    date: '2026-08-04',
    image: '/images/blog/metatrader-5-trading-terminal.webp',
    imageAlt:
      'MetaTrader 5 terminal layout: a candlestick chart with a moving average and volume histogram beside a depth of market order ladder',
    author: 'FinVibe Capital',
    featured: true,
    sample: true,
    content: [
      {
        type: 'p',
        text: 'MetaTrader 5 is the terminal behind every FinVibe Capital account. This article summarises what the platform provides, drawn from the detail on our platform page.',
      },
      { type: 'h2', text: 'Order execution' },
      {
        type: 'p',
        text: 'MT5 supports market, limit and stop orders, one-click trading, and Depth of Market, so available liquidity is visible before a price is committed to.',
      },
      { type: 'h2', text: 'Charting and analysis' },
      {
        type: 'p',
        text: 'The platform ships 21 timeframes and more than 80 built-in indicators, alongside custom indicators written in MQL5 — a step up from the 9 timeframes available in MT4.',
      },
      { type: 'h2', text: 'Automation' },
      {
        type: 'p',
        text: 'Expert Advisors can be built, backtested and run in MQL5. The multi-threaded strategy tester validates a system against historical data before live capital is involved.',
      },
      { type: 'h2', text: 'Across devices' },
      {
        type: 'p',
        text: 'MetaTrader 5 runs on Windows and Mac desktop, iOS and Android apps, and the browser-based Web Terminal — one account, synchronised across each.',
      },
    ],
  },
  {
    slug: 'understanding-the-instruments-you-can-trade',
    title: 'Understanding the Instruments You Can Trade',
    excerpt:
      'Forex, metals, commodities, indices and shares sit in a single account. Here is how the categories differ and what each covers.',
    category: 'Market Insights',
    date: '2026-07-28',
    image: '/images/blog/global-multi-asset-markets.webp',
    imageAlt:
      'A wireframe globe with market centres linked by trade routes, representing currency pairs, metals, commodities, indices and shares held in one account',
    author: 'FinVibe Capital',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'A FinVibe Capital account reaches over 1,000 instruments across five categories. Knowing how they differ is the starting point for building any strategy.',
      },
      { type: 'h2', text: 'Currency pairs' },
      {
        type: 'p',
        text: 'The forex market runs around the clock, and more than 60 pairs are available with rapid order execution.',
      },
      { type: 'h2', text: 'Metals and commodities' },
      {
        type: 'p',
        text: 'Spot metals such as gold and silver are often used to offset risk elsewhere in a portfolio. Energy and agricultural commodities, including crude oil and natural gas, track global demand.',
      },
      { type: 'h2', text: 'Indices and shares' },
      {
        type: 'p',
        text: 'Major indices including the Dow Jones, NASDAQ and S&P 500 sit alongside shares in some of the world’s largest listed companies.',
      },
    ],
  },
  {
    slug: 'how-account-types-differ',
    title: 'How Account Types Differ',
    excerpt:
      'Standard, VIP, Raw and Islamic accounts vary by minimum deposit, spread profile and commission. A short guide to reading the differences.',
    category: 'Education',
    date: '2026-07-21',
    image: '/images/blog/trading-account-tiers.webp',
    imageAlt:
      'Four ascending account tiers, each marked with a spread bracket that narrows as the tier rises',
    author: 'FinVibe Capital',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'FinVibe Capital offers four account types. They differ mainly in minimum deposit, spread profile and whether commission applies.',
      },
      { type: 'h2', text: 'Reading the table' },
      {
        type: 'p',
        text: 'Spreads range from standard through tight to ultra-low as the account tier rises, and commission moves in the opposite direction. Minimum trade size starts at 0.01 lots across every tier.',
      },
      { type: 'h2', text: 'Swap-free trading' },
      {
        type: 'p',
        text: 'The Standard Islamic account is structured for traders who require swap-free conditions. Current terms are shown in full on the account types section of the home page.',
      },
    ],
  },
  {
    slug: 'copy-trading-and-signal-services',
    title: 'Copy Trading and Signal Services',
    excerpt:
      'How signal subscriptions work inside MetaTrader 5, and what stays under your control when positions are mirrored automatically.',
    category: 'Trading',
    date: '2026-07-14',
    image: '/images/blog/copy-trading-signal-network.webp',
    imageAlt:
      'A signal provider price chart broadcasting to four subscriber accounts that mirror the same position line',
    author: 'FinVibe Capital',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Copy trading lets one account mirror the positions of another. Inside MetaTrader 5 this runs through the MQL5 community.',
      },
      { type: 'h2', text: 'How it works' },
      {
        type: 'p',
        text: 'Subscribing to a signal provider mirrors their positions automatically. Both paid and free providers are listed in the marketplace.',
      },
      { type: 'h2', text: 'What stays in your hands' },
      {
        type: 'p',
        text: 'Subscribers keep full control: a subscription can be ended, or an individual trade closed, at any time.',
      },
    ],
  },
  {
    slug: 'using-the-economic-calendar',
    title: 'Using the Economic Calendar',
    excerpt:
      'The MT5 terminal carries an economic calendar and a live news feed. A short look at aligning entries with scheduled releases.',
    category: 'Forex',
    date: '2026-07-07',
    image: '/images/blog/economic-calendar-volatility.webp',
    imageAlt:
      'An economic release timeline with impact-rated event markers above a currency price line that turns volatile after the high-impact release',
    author: 'FinVibe Capital',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'Scheduled data releases move currency markets. MetaTrader 5 builds the calendar directly into the terminal, so it sits next to the charts.',
      },
      { type: 'h2', text: 'Built into the terminal' },
      {
        type: 'p',
        text: 'An economic calendar and a real-time news feed ship with the platform, which means entries can be aligned with scheduled releases without leaving it.',
      },
      { type: 'h2', text: 'A note on risk' },
      {
        type: 'p',
        text: 'Scheduled releases can widen spreads and increase volatility. Nothing in this article is a recommendation to trade around them.',
      },
    ],
  },
  {
    slug: 'what-finvibe-capital-is-building',
    title: 'What FinVibe Capital Is Building',
    excerpt:
      'A short summary of our mission, the values behind it, and where to read the detail.',
    category: 'Company Updates',
    date: '2026-06-30',
    image: '/images/blog/finvibe-platform-architecture.webp',
    imageAlt:
      'Stacked layers of trading platform architecture carrying market data points and converging on a single point of light',
    author: 'FinVibe Capital',
    sample: true,
    content: [
      {
        type: 'p',
        text: 'FinVibe Capital exists to give traders the tools, speed and confidence to work in fast-moving financial markets.',
      },
      { type: 'h2', text: 'Where to read more' },
      {
        type: 'p',
        text: 'Our mission and values page sets out the thinking in full, including the regions we do not serve and the risk disclosures that apply.',
      },
    ],
  },
]

/* ── Accessors ──────────────────────────────────────────────────────────── */

const byNewestFirst = (a: Article, b: Article) => b.date.localeCompare(a.date)

/** Every article, newest first. */
export function getArticles(): Article[] {
  return [...articles].sort(byNewestFirst)
}

/** The featured article, or the newest one when none is flagged. */
export function getFeaturedArticle(): Article | undefined {
  return articles.find((article) => article.featured) ?? getArticles()[0]
}

/** Everything except the featured article, newest first. */
export function getLatestArticles(): Article[] {
  const featured = getFeaturedArticle()
  return getArticles().filter((article) => article.slug !== featured?.slug)
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug)
}

/** Same category first, then newest. Used by the article page. */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const others = getArticles().filter((entry) => entry.slug !== article.slug)
  const sameCategory = others.filter((entry) => entry.category === article.category)
  const rest = others.filter((entry) => entry.category !== article.category)
  return [...sameCategory, ...rest].slice(0, limit)
}

/** True while any entry is still placeholder content. */
export function hasSampleArticles(): boolean {
  return articles.some((article) => article.sample)
}

/** Categories that actually have at least one article, in canonical order. */
export function getUsedCategories(): BlogCategory[] {
  return BLOG_CATEGORIES.filter((category) =>
    articles.some((article) => article.category === category)
  )
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/**
 * `2026-08-04` → `4 August 2026`.
 *
 * Formatted by hand rather than with `toLocaleDateString` so the output cannot
 * drift with the runtime locale.
 */
export function formatArticleDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return `${day} ${MONTHS[month - 1]} ${year}`
}
