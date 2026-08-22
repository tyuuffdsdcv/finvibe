/**
 * Market news aggregation.
 *
 * Fans out across every feed in `FEEDS` in parallel, tags each story with the
 * publisher and the market category the feed covers, removes duplicates, and
 * returns one reverse-chronological wire.
 *
 * ── Why this is a lib rather than only a route handler ──────────────────────
 * `/news` renders its first screen on the server, so the headlines are in the
 * HTML for crawlers and for the first paint. Calling this directly from the
 * page avoids the page making an HTTP request to our own API just to reach code
 * already running in the same process. `/api/news` stays as a thin wrapper over
 * the same function, because the client needs it for the refresh button and the
 * home page section fetches from it on scroll.
 *
 * ── Why several feeds rather than one ───────────────────────────────────────
 * The previous implementation walked a list and returned the first feed that
 * answered, so the page showed whichever publisher responded first and nothing
 * else. That made category filtering impossible and let one slow origin decide
 * the payload. Fanning out costs no extra wall-clock and a failed feed now
 * degrades a single category instead of the page.
 *
 * ── Attribution ─────────────────────────────────────────────────────────────
 * Every item carries the real publisher name in `source`, and the UI displays
 * it. Stories are linked, never rehosted: only the headline, the feed's own
 * summary and the feed's own thumbnail are used, all of which the publisher
 * syndicates for this purpose.
 */

/** Market category a feed covers. Drives the filter chips on `/news`. */
export type NewsCategory =
  | 'Markets'
  | 'Forex'
  | 'Commodities'
  | 'Stocks'
  | 'Economy'
  | 'Business'

interface Feed {
  url: string
  /** Publisher, shown on every card. */
  source: string
  category: NewsCategory
}

/**
 * Feed order matters: dedupe keeps the first occurrence of a story, so the
 * more specifically categorised feeds are listed before the general ones. A
 * headline syndicated to both "Forex" and "Business" is therefore filed under
 * Forex, which is the more useful label on a trading site.
 */
const FEEDS: Feed[] = [
  { url: 'https://www.investing.com/rss/news_1.rss', source: 'Investing.com', category: 'Forex' },
  { url: 'https://www.investing.com/rss/news_11.rss', source: 'Investing.com', category: 'Commodities' },
  { url: 'https://www.investing.com/rss/news_25.rss', source: 'Investing.com', category: 'Stocks' },
  { url: 'https://www.investing.com/rss/news_14.rss', source: 'Investing.com', category: 'Economy' },
  { url: 'https://www.investing.com/rss/news_95.rss', source: 'Investing.com', category: 'Economy' },
  { url: 'https://www.cnbc.com/id/100003114/device/rss/rss.html', source: 'CNBC', category: 'Markets' },
  { url: 'https://feeds.bbci.co.uk/news/business/rss.xml', source: 'BBC News', category: 'Business' },
  { url: 'https://www.theguardian.com/business/rss', source: 'The Guardian', category: 'Business' },
]

/** Category order for the filter row. Kept here so no component hard-codes it. */
export const NEWS_CATEGORIES: NewsCategory[] = [
  'Markets',
  'Forex',
  'Commodities',
  'Stocks',
  'Economy',
  'Business',
]

export interface NewsItem {
  /** Stable key for React lists. Derived, so it survives a re-fetch. */
  id: string
  title: string
  link: string
  /** ISO 8601. Normalised here so no client ever parses a feed's own format. */
  pubDate: string
  description: string
  image: string
  source: string
  category: NewsCategory
}

export interface NewsWire {
  items: NewsItem[]
  categories: NewsCategory[]
  /** Feeds that did not answer, so the UI can say the wire is partial. */
  unavailable: string[]
  fetchedAt: string
}

/** Most items any single response will carry. */
export const MAX_ITEMS = 48

/** Items per feed. Enough for breadth without letting one publisher dominate. */
const PER_FEED = 12

/** How many top stories get an og:image lookup when the feed carried none. */
const OG_BACKFILL_LIMIT = 12

const USER_AGENT = 'Mozilla/5.0 (compatible; NewsBot/1.0)'

/** Seconds the feed responses stay cached. Matches the page's revalidate. */
export const NEWS_REVALIDATE_SECONDS = 300 as const

/* ── XML helpers ────────────────────────────────────────────────────────── */

function extractTag(block: string, tag: string): string {
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
    'i'
  )
  const m = block.match(re)
  return (m?.[1] ?? m?.[2] ?? '').trim()
}

function extractAttr(block: string, tagLocalName: string, attr: string): string {
  const re = new RegExp(`<(?:[\\w-]+:)?${tagLocalName}[^>]*\\s${attr}=["']([^"']+)["']`, 'i')
  return block.match(re)?.[1] ?? ''
}

function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#039;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    // `&amp;` is decoded last, so `&amp;lt;` does not turn into a real tag.
    .replace(/&amp;/g, '&')
}

function stripHtml(html: string): string {
  // Decode first so encoded tags like &lt;p&gt; are also removed.
  return decodeEntities(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

/**
 * Feeds disagree on date format. BBC, CNBC and the Guardian send RFC 822;
 * Investing.com sends `YYYY-MM-DD HH:mm:ss` with no zone, which `Date` parses
 * inconsistently across runtimes. That shape is read as UTC explicitly, and
 * anything unparseable falls back to now, so an item is never dropped purely
 * over a malformed timestamp.
 */
function toIsoDate(raw: string): string {
  const trimmed = raw.trim()

  if (/^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    const parsed = new Date(`${trimmed.replace(' ', 'T')}Z`)
    if (!Number.isNaN(parsed.getTime())) return parsed.toISOString()
  }

  const parsed = new Date(trimmed)
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString()
}

/** BBC syndicates 240px thumbnails; the same path serves an 800px render. */
function upgradeImageUrl(url: string): string {
  if (!url) return url
  if (url.includes('ichef.bbci.co.uk')) {
    return url.replace(/\/standard\/\d+\//, '/standard/800/')
  }
  return url
}

/** Collapses a headline to a comparison key, so near-identical copies merge. */
function titleKey(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

function parseItems(xml: string, feed: Feed): NewsItem[] {
  const items: NewsItem[] = []

  for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const block = match[1]

    const title = stripHtml(extractTag(block, 'title'))

    const linkMatch =
      block.match(/<link>\s*(https?:\/\/[^\s<]+)\s*<\/link>/i) ??
      block.match(/<guid[^>]*>\s*(https?:\/\/[^\s<]+)\s*<\/guid>/i)
    const link = linkMatch?.[1]?.trim() ?? ''

    if (!title || !link) continue

    const rawImage =
      extractAttr(block, 'thumbnail', 'url') ||
      extractAttr(block, 'content', 'url') ||
      extractAttr(block, 'enclosure', 'url') ||
      block.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ||
      ''

    items.push({
      id: `${feed.category}:${titleKey(title).slice(0, 64)}`,
      title,
      link,
      pubDate: toIsoDate(extractTag(block, 'pubDate')),
      description: stripHtml(extractTag(block, 'description')).slice(0, 220),
      image: upgradeImageUrl(decodeEntities(rawImage)),
      source: feed.source,
      category: feed.category,
    })

    if (items.length >= PER_FEED) break
  }

  return items
}

/* ── Network ────────────────────────────────────────────────────────────── */

async function fetchWithTimeout(url: string, ms: number, revalidate?: number) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  try {
    return await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      signal: controller.signal,
      ...(revalidate === undefined ? {} : { next: { revalidate } }),
    })
  } finally {
    clearTimeout(timer)
  }
}

async function loadFeed(feed: Feed): Promise<NewsItem[]> {
  const res = await fetchWithTimeout(feed.url, 8000, NEWS_REVALIDATE_SECONDS)
  if (!res.ok) throw new Error(`${feed.url} responded ${res.status}`)
  return parseItems(await res.text(), feed)
}

/** Reads og:image off an article page, for feeds that syndicate no thumbnail. */
async function fetchOgImage(articleUrl: string): Promise<string> {
  try {
    const res = await fetchWithTimeout(articleUrl, 3000)
    if (!res.ok) return ''
    const html = await res.text()
    const m =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i) ??
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)
    return m?.[1] ?? ''
  } catch {
    return ''
  }
}

/* ── Public entry point ─────────────────────────────────────────────────── */

/**
 * The aggregated wire, newest first.
 *
 * Never throws and never rejects: a feed that fails is listed in `unavailable`
 * and contributes nothing, so a partial wire is still a usable wire. An empty
 * `items` array means every feed failed, which the caller reports as an error
 * state rather than as an empty market.
 */
export async function loadNews(limit: number = MAX_ITEMS): Promise<NewsWire> {
  const settled = await Promise.allSettled(FEEDS.map(loadFeed))

  const unavailable: string[] = []
  const collected: NewsItem[] = []

  settled.forEach((result, i) => {
    if (result.status === 'fulfilled') collected.push(...result.value)
    else unavailable.push(`${FEEDS[i].source} · ${FEEDS[i].category}`)
  })

  // Dedupe on both the canonical link and a normalised headline, because the
  // same story reaches us from several feeds under slightly different wording.
  const seenLinks = new Set<string>()
  const seenTitles = new Set<string>()
  const deduped = collected.filter((item) => {
    const key = titleKey(item.title)
    if (seenLinks.has(item.link) || seenTitles.has(key)) return false
    seenLinks.add(item.link)
    seenTitles.add(key)
    return true
  })

  deduped.sort((a, b) => b.pubDate.localeCompare(a.pubDate))

  const capped = Math.max(1, Math.min(limit, MAX_ITEMS))
  const items = deduped.slice(0, capped)

  // Backfill artwork only for the stories most likely to be shown large, and
  // only where the feed gave us nothing. Each lookup is capped at 3s and
  // failures resolve to '', so this cannot stall the response or drop an item.
  const needsImage = items.slice(0, OG_BACKFILL_LIMIT).filter((item) => !item.image)

  if (needsImage.length > 0) {
    const resolved = await Promise.all(needsImage.map((item) => fetchOgImage(item.link)))
    needsImage.forEach((item, i) => {
      item.image = resolved[i]
    })
  }

  return {
    items,
    categories: NEWS_CATEGORIES,
    unavailable,
    fetchedAt: new Date().toISOString(),
  }
}
