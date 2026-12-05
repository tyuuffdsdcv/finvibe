/**
 * FAQ store for `/faqs`.
 *
 * ── Provenance ──────────────────────────────────────────────────────────────
 * Every question and answer below is transcribed from the client-supplied
 * document "FinVibe Capital — FAQ Page (15 Questions)". `ref` carries the
 * question number from that document so any answer on the page can be traced
 * back to the source copy. Nothing here is invented or paraphrased: the only
 * edits are typographic (the source file's mis-encoded dash characters are
 * restored to real em dashes).
 *
 * Grouping into `FAQ_TOPICS` is a presentation decision made here — the source
 * document is a flat list of 15. Adding a question means adding one entry to
 * `FAQ_ITEMS` with a `topic` that exists below; the rail counts, the search
 * index, the anchor links and the `FAQPage` structured data all derive from
 * this file, so no component needs touching.
 *
 * ── Known inconsistency ─────────────────────────────────────────────────────
 * A15 states the Standard Islamic account "is swap-free", while
 * `text.json → pricing.plans` lists its swap as "Free For 14 Days". Both are
 * client copy and they disagree. The FAQ document is the newer of the two, so
 * it is reproduced verbatim here and the pricing table is left untouched. This
 * needs a decision from the client before either is treated as final.
 */

/** A topic in the sticky rail. `id` doubles as the section anchor. */
export interface FaqTopic {
  id: string
  /** Rail + section label. */
  label: string
  /** One line under the section heading. */
  blurb: string
  /** Two-digit index rendered beside the rail entry. */
  index: string
}

/** A contextual internal link rendered under an answer. */
export interface FaqLink {
  label: string
  href: string
}

export interface FaqItem {
  /** Anchor slug. Deep links use `/faqs#<id>`. */
  id: string
  /** Question number in the source document. */
  ref: number
  q: string
  a: string
  topic: FaqTopic['id']
  /**
   * Extra search terms that a visitor might type but that the question and
   * answer text do not contain (synonyms, abbreviations, alternate spellings).
   * Search matches question + answer + these.
   */
  keywords?: string[]
  links?: FaqLink[]
}

export const FAQ_TOPICS: FaqTopic[] = [
  {
    id: 'getting-started',
    index: '01',
    label: 'Getting Started',
    blurb: 'What FinVibe Capital is, how to open an account, and how to practise first.',
  },
  {
    id: 'accounts-funding',
    index: '02',
    label: 'Accounts & Funding',
    blurb: 'Minimum deposits, choosing a tier, moving money in and out, and swap-free trading.',
  },
  {
    id: 'markets',
    index: '03',
    label: 'Markets & Instruments',
    blurb: 'What you can trade from a single account, and how currency trading works.',
  },
  {
    id: 'costs-leverage',
    index: '04',
    label: 'Costs & Leverage',
    blurb: 'Spreads, commission and what leverage does to both sides of a position.',
  },
  {
    id: 'platform-apps',
    index: '05',
    label: 'Platform & Apps',
    blurb: 'MetaTrader 5 on desktop, browser and mobile, and how to get it installed.',
  },
  {
    id: 'trust-compliance',
    index: '06',
    label: 'Trust & Compliance',
    blurb: 'Who operates FinVibe Capital, how funds are held, and where trading is legal.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  /* ── 01 Getting Started ─────────────────────────────────────────────── */
  {
    id: 'what-is-finvibe-capital',
    ref: 1,
    topic: 'getting-started',
    q: 'What is FinVibe Capital?',
    a: 'FinVibe Capital is a multi-asset online trading platform. From one MetaTrader 5 account you can trade over 1,000 instruments across Forex, metals, commodities, indices and shares on desktop, web and mobile.',
    keywords: ['about', 'company', 'who', 'broker', 'overview'],
    links: [
      { label: 'Our mission and values', href: '/mission' },
      { label: 'Instruments available', href: '/#markets' },
    ],
  },
  {
    id: 'how-to-open-a-trading-account',
    ref: 4,
    topic: 'getting-started',
    q: 'How do I open a trading account and start trading?',
    a: 'In three steps: register, verify your ID and address, then fund your account. Once funded, download MetaTrader 5 and start trading on desktop, web or mobile. Registration takes minutes.',
    keywords: ['sign up', 'signup', 'register', 'kyc', 'verification', 'onboarding'],
    links: [
      { label: 'Open an account', href: 'https://my.finvibescapital.com/register' },
      { label: 'The three-step walkthrough', href: '/platform#get-started' },
    ],
  },
  {
    id: 'free-demo-trading-account',
    ref: 7,
    topic: 'getting-started',
    q: 'Can I practise with a free demo trading account?',
    a: 'Yes. A demo account lets you trade live market prices with virtual funds on MetaTrader 5 — no deposit, no risk. It is the safest way to test a strategy before trading real money.',
    keywords: ['practice', 'practise', 'paper trading', 'virtual', 'simulator', 'risk free'],
    links: [{ label: 'What the MT5 terminal offers', href: '/platform' }],
  },

  /* ── 02 Accounts & Funding ──────────────────────────────────────────── */
  {
    id: 'minimum-deposit',
    ref: 5,
    topic: 'accounts-funding',
    q: 'What is the minimum deposit?',
    a: '$100 on the Standard, Advance VIP, RAW and Standard Islamic accounts, and $150,000 on Platinum. Every account trades from 0.01 lots, so you can start small and upgrade as you grow.',
    keywords: ['minimum', 'deposit', 'how much', 'cheapest', 'starting capital', 'lot size'],
    links: [{ label: 'Compare account types', href: '/#accounts' }],
  },
  {
    id: 'which-account-type',
    ref: 6,
    topic: 'accounts-funding',
    q: 'Which trading account type should I choose?',
    a: 'Standard suits new traders with standard spreads and zero commission. Advance VIP adds tighter spreads for higher volumes. RAW offers ultra-low raw spreads with minimal commission for scalpers. Standard Islamic is the swap-free option.',
    keywords: ['standard', 'vip', 'raw', 'islamic', 'compare', 'tier', 'scalping'],
    links: [{ label: 'See the four account types side by side', href: '/#accounts' }],
  },
  {
    id: 'deposits-and-withdrawals',
    ref: 8,
    topic: 'accounts-funding',
    q: 'How do I deposit and withdraw funds?',
    a: 'Deposits are made from your client portal and credited within minutes. Withdrawals are requested from the same portal and returned to your original payment method. Account verification must be complete before your first withdrawal.',
    keywords: ['payment', 'withdrawal', 'funding', 'bank', 'card', 'client portal', 'payout'],
    links: [
      { label: 'Client portal', href: 'https://my.finvibescapital.com/login' },
      { label: 'Contact support', href: '/contact' },
    ],
  },
  {
    id: 'islamic-swap-free-account',
    ref: 15,
    topic: 'accounts-funding',
    q: 'Is trading halal, and does FinVibe offer an Islamic account?',
    a: 'Trading is widely considered permissible when it avoids riba (interest) from overnight swaps. The Standard Islamic account is swap-free, starts at $100, offers leverage up to 1:500 and trades from 0.01 lots.',
    keywords: ['halal', 'haram', 'sharia', 'shariah', 'riba', 'swap free', 'muslim', 'islamic'],
    links: [{ label: 'Standard Islamic account terms', href: '/#accounts' }],
  },

  /* ── 03 Markets & Instruments ───────────────────────────────────────── */
  {
    id: 'what-markets-can-i-trade',
    ref: 9,
    topic: 'markets',
    q: 'What markets can I trade on FinVibe?',
    a: 'Over 1,000 CFD instruments: 60+ forex pairs, 8+ metals including gold and silver, 20+ commodities such as crude oil and natural gas, 15+ indices including the Dow Jones, NASDAQ and S&P 500, and 200+ global shares.',
    keywords: [
      'instruments',
      'cfd',
      'gold',
      'silver',
      'oil',
      'stocks',
      'equities',
      'nasdaq',
      'dow jones',
      'sp500',
    ],
    links: [{ label: 'Browse the five market categories', href: '/#markets' }],
  },
  {
    id: 'what-is-forex-trading',
    ref: 10,
    topic: 'markets',
    q: 'What is forex trading and how does it work?',
    a: 'Forex trading means buying one currency while selling another, quoted in pairs like EUR/USD. You profit if the pair moves your way and lose if it moves against you. The forex market runs 24 hours a day, five days a week.',
    keywords: ['fx', 'currency', 'currencies', 'pairs', 'eurusd', 'beginner', 'explained'],
    links: [{ label: 'Read the trading guides', href: '/articles' }],
  },

  /* ── 04 Costs & Leverage ────────────────────────────────────────────── */
  {
    id: 'what-is-leverage',
    ref: 11,
    topic: 'costs-leverage',
    q: 'What is leverage in trading and how much does FinVibe offer?',
    a: 'Leverage lets you control a larger position with a smaller deposit — at 1:500, $1,000 controls $500,000. FinVibe offers dynamic leverage up to 1:500. Leverage magnifies both profits and losses, so always use a stop loss.',
    keywords: ['margin', 'leverage', '1:500', 'stop loss', 'position size', 'risk'],
    links: [{ label: 'Before you trade: know the reality', href: '/platform#reality-check' }],
  },
  {
    id: 'spreads-and-commissions',
    ref: 12,
    topic: 'costs-leverage',
    q: 'What spreads and commissions does FinVibe charge?',
    a: 'The spread is the gap between the buy and sell price and is your main trading cost. FinVibe offers spreads from 0.0 pips with zero commission on Standard, Islamic and VIP accounts, and raw spreads with minimal commission on RAW. No hidden fees.',
    keywords: ['fees', 'cost', 'pips', 'commission', 'charges', 'spread', 'hidden fees'],
    links: [{ label: 'Spread and commission by account', href: '/#accounts' }],
  },

  /* ── 05 Platform & Apps ─────────────────────────────────────────────── */
  {
    id: 'download-mt5',
    ref: 13,
    topic: 'platform-apps',
    q: 'What trading platform does FinVibe use, and how do I download MT5?',
    a: 'FinVibe runs on MetaTrader 5. Download MT5 for Windows, Android or iOS from the platform page, or trade in your browser with WebTrader. Log in with your credentials and select the FinVibes-Trade server.',
    keywords: [
      'metatrader',
      'mt5',
      'mt4',
      'download',
      'install',
      'webtrader',
      'server',
      'windows',
      'mac',
    ],
    links: [
      { label: 'MetaTrader 5 platform page', href: '/platform' },
      { label: 'Download links', href: '/platform#get-started' },
    ],
  },
  {
    id: 'mobile-trading-app',
    ref: 14,
    topic: 'platform-apps',
    q: 'Is there a FinVibe mobile trading app?',
    a: 'Yes. Trade through the MetaTrader 5 mobile app for Android and iOS with full charting, live quotes and one-click execution. Positions sync instantly between mobile, desktop and WebTrader.',
    keywords: ['app', 'iphone', 'ios', 'android', 'phone', 'mobile', 'tablet'],
    links: [{ label: 'Multi-device access', href: '/platform#core-services' }],
  },

  /* ── 06 Trust & Compliance ──────────────────────────────────────────── */
  {
    id: 'is-finvibe-safe-and-regulated',
    ref: 2,
    topic: 'trust-compliance',
    q: 'Is FinVibe Capital a safe and regulated broker?',
    a: 'FinVibe Capital is operated by Fin Vibes Capital Limited and works only through regulated, licensed broker partnerships. Client funds are held in segregated accounts, and trades run on an STP execution model.',
    keywords: ['safe', 'scam', 'legit', 'regulated', 'licence', 'license', 'segregated', 'stp'],
    links: [
      { label: 'Who we are', href: '/mission' },
      { label: 'Restricted regions and risk disclosure', href: '/mission' },
    ],
  },
  {
    id: 'is-forex-legal-in-uae',
    ref: 3,
    topic: 'trust-compliance',
    q: 'Is forex trading legal in the UAE and Dubai?',
    a: 'Yes. Forex trading is legal in the UAE, overseen by the Securities and Commodities Authority (SCA), with the DFSA and FSRA regulating firms in the DIFC and ADGM. Residents can also trade with reputable international brokers.',
    keywords: ['uae', 'dubai', 'abu dhabi', 'legal', 'sca', 'dfsa', 'fsra', 'difc', 'adgm'],
    links: [{ label: 'Jurisdictions we do not serve', href: '/mission' }],
  },
]

/* ── Accessors ──────────────────────────────────────────────────────────── */

/**
 * Items grouped by topic, in `FAQ_TOPICS` order, with empty topics dropped.
 *
 * Within a topic, items keep their `FAQ_ITEMS` order rather than their source
 * document number, so the reading order on the page is the authored one.
 */
export function getFaqsByTopic(): { topic: FaqTopic; items: FaqItem[] }[] {
  return FAQ_TOPICS.map((topic) => ({
    topic,
    items: FAQ_ITEMS.filter((item) => item.topic === topic.id),
  })).filter((group) => group.items.length > 0)
}

export function getFaqCount(): number {
  return FAQ_ITEMS.length
}

export function getFaqTopicCount(): number {
  return getFaqsByTopic().length
}

/**
 * The Q&A pairs for `FAQPage` structured data, in the same order the page
 * renders them — Google requires the marked-up answers to be visible on the
 * page, and keeping one source for both is what guarantees it.
 */
export function getFaqSchemaEntries(): { q: string; a: string }[] {
  return getFaqsByTopic().flatMap((group) =>
    group.items.map((item) => ({ q: item.q, a: item.a }))
  )
}

/**
 * Lowercased haystack for the client-side search box: question, answer and any
 * extra keywords. Built here so the search component never needs to know what
 * an `FaqItem` is made of.
 */
export function buildFaqSearchIndex(item: FaqItem): string {
  return [item.q, item.a, ...(item.keywords ?? [])].join(' ').toLowerCase()
}
