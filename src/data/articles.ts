import rawArticles from './articles.json'

/**
 * Article store for `/articles`.
 *
 * ── Where the content lives ─────────────────────────────────────────────────
 * The articles themselves are in `articles.json`, alongside `text.json`, so a
 * new article is authored by adding one object to that file — no TypeScript
 * required. This module owns the types, validates the JSON, and exposes the
 * accessors the pages use.
 *
 * JSON carries no type information, so everything the compiler used to check is
 * checked here at module load instead: an unknown `category`, a `content` block
 * with a misspelled `type`, a malformed `date`, a duplicate `slug` or a missing
 * field throws immediately. Because this module is imported by the article pages
 * and by `sitemap.ts`, that throw fails `next build` with a message naming the
 * offending article and field, rather than shipping a page that silently renders
 * nothing. See `parseArticle` below for the full list of rules.
 *
 * ── Provenance, and a warning ───────────────────────────────────────────────
 * These articles were NOT supplied by the client. The client document behind
 * `/faqs` contains 15 questions and nothing else: no article titles, topics or
 * copy. Everything in `articles.json` was drafted in-house, including the
 * `date` values, which are placeholders rather than real publication dates.
 *
 * Product facts are not invented, and trace to exactly two places:
 *
 *   1. `src/data/faqs.ts` — the client-supplied FAQ document (account minimums,
 *      spreads, commission, leverage ceiling, instrument counts, execution
 *      model, swap-free terms, the FinVibes-Trade server name).
 *   2. `src/data/text.json` — the shipped platform and markets copy (MT5
 *      timeframes, indicator counts, strategy tester, Depth of Market,
 *      device coverage, per-category instrument counts).
 *
 * Everything else is general market mechanics, which is the point of an
 * education archive. No article states a price, a return, a date-stamped market
 * move or a performance figure, and none recommends a position. Even so, this is
 * unreviewed copy published under the FinVibe Capital byline on a regulated
 * financial site: it needs client sign-off, and the placeholder dates need
 * replacing with real ones, before it should be treated as published.
 *
 * ── Scope ───────────────────────────────────────────────────────────────────
 * Three entries, each expanding a single answer from the FAQ document: Q10
 * (what forex is), Q11 (leverage) and Q12 (spreads and commission). A wider set
 * was drafted and cut back to these on request, so the archive stays small
 * enough to review line by line.
 */

/**
 * Canonical category list.
 *
 * Deliberately broader than what the current three articles use: it is the
 * taxonomy, not a summary of the data. `getUsedCategories()` hides the empty
 * ones from the filter, so an unused entry here costs nothing and adding a
 * Metals article later needs no code change.
 */
export const ARTICLE_CATEGORIES = [
  'Market Insights',
  'Trading',
  'Forex',
  'Metals',
  'Commodities',
  'MT5',
  'Education',
  'Company Updates',
] as const

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number]

/** Filter value covering every category. Not a category an article can carry. */
export const ALL_CATEGORIES = 'All' as const

/**
 * Cover artwork.
 *
 * `object` is the house treatment: a transparent 3D brand asset floated over
 * generated gradient-and-grid art, which is why the library of cut-out renders
 * in `/public/images` works as cover art without a single stock photograph.
 * `bleed` fills the frame edge to edge, for assets that are already a complete
 * composition (a photograph, or a full-frame render). No current article uses
 * `bleed`; it is kept because it is the only sane treatment for a photographic
 * cover, and `ArticleCover` already implements it.
 */
export interface ArticleCover {
  src: string
  alt: string
  fit: 'object' | 'bleed'
}

/** A block in an article body. */
export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'stats'; items: { value: string; label: string }[] }
  /** A figure. `object` floats a transparent brand render; `bleed` fills the frame. */
  | { type: 'image'; src: string; alt: string; caption?: string; fit: 'object' | 'bleed' }
  /** A grid of titled cards, for side-by-side options. */
  | { type: 'cards'; items: { title: string; text: string }[] }
  /** A numbered sequence of titled steps. */
  | { type: 'steps'; items: { title: string; text: string }[] }
  /** Two columns: what to do and what never to do. */
  | { type: 'dosdonts'; dos: string[]; donts: string[]; doTitle?: string; dontTitle?: string }
  /** A comparison table: a header row and body rows of equal length. */
  | { type: 'table'; caption?: string; head: string[]; rows: string[][] }
  /** Questions and answers. Also emitted as FAQPage structured data. */
  | { type: 'faq'; items: { q: string; a: string }[] }

export interface Article {
  slug: string
  title: string
  /** Short deck shown on cards and under the article title. */
  excerpt: string
  category: ArticleCategory
  /** ISO `YYYY-MM-DD`. Rendered inside a <time dateTime> element. */
  date: string
  /**
   * ISO `YYYY-MM-DD` of the last change to what the article says. Omit it until
   * the copy changes, and leave it alone for styling or typo fixes. Feeds
   * `dateModified`, `article:modified_time` and the sitemap, never the page.
   */
  updated?: string
  /** `null` renders the branded placeholder instead of an image. */
  cover: ArticleCover | null
  author: string
  featured?: boolean
  /** Optional 1200x630 image for social share cards, root-relative under /public. */
  shareImage?: string
  /** Three or four lines summarising the article, rendered above the body. */
  takeaways: string[]
  content: ArticleBlock[]
}

/* ── Validation ─────────────────────────────────────────────────────────────
   Runs once, at module load. Any failure throws during `next build`. Messages
   name the article and the field so the fix is obvious from the build log. */

function fail(where: string, problem: string): never {
  throw new Error(`src/data/articles.json — ${where}: ${problem}`)
}

/** Present, a string, and not just whitespace. */
function str(record: Record<string, unknown>, key: string, where: string): string {
  const value = record[key]
  if (typeof value !== 'string' || value.trim() === '') {
    fail(where, `"${key}" must be a non-empty string (received ${JSON.stringify(value)})`)
  }
  return value
}

function strArray(record: Record<string, unknown>, key: string, where: string): string[] {
  const value = record[key]
  if (!Array.isArray(value) || value.length === 0) {
    fail(where, `"${key}" must be a non-empty array of strings`)
  }
  value.forEach((entry, i) => {
    if (typeof entry !== 'string' || entry.trim() === '') {
      fail(where, `"${key}[${i}]" must be a non-empty string`)
    }
  })
  return value as string[]
}

function asRecord(value: unknown, where: string): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    fail(where, 'expected an object')
  }
  return value as Record<string, unknown>
}

/** A non-empty array of objects, each carrying two non-empty string fields. */
function pairs<A extends string, B extends string>(
  record: Record<string, unknown>,
  key: string,
  first: A,
  second: B,
  where: string
): ({ [K in A | B]: string })[] {
  const value = record[key]
  if (!Array.isArray(value) || value.length === 0) {
    fail(where, `"${key}" must be a non-empty array of { ${first}, ${second} }`)
  }
  return value.map((entry, i) => {
    const item = asRecord(entry, `${where} ${key}[${i}]`)
    return {
      [first]: str(item, first, `${where} ${key}[${i}]`),
      [second]: str(item, second, `${where} ${key}[${i}]`),
    } as { [K in A | B]: string }
  })
}

function parseBlock(value: unknown, where: string): ArticleBlock {
  const block = asRecord(value, where)
  const type = block.type

  switch (type) {
    case 'p':
    case 'h2':
    case 'quote':
      return { type, text: str(block, 'text', where) }

    case 'list':
      return { type, items: strArray(block, 'items', where) }

    case 'callout':
      return {
        type,
        title: str(block, 'title', where),
        text: str(block, 'text', where),
      }

    case 'stats': {
      const items = block.items
      if (!Array.isArray(items) || items.length === 0) {
        fail(where, '"items" must be a non-empty array of { value, label }')
      }
      return {
        type,
        items: items.map((entry, i) => {
          const stat = asRecord(entry, `${where} items[${i}]`)
          return {
            value: str(stat, 'value', `${where} items[${i}]`),
            label: str(stat, 'label', `${where} items[${i}]`),
          }
        }),
      }
    }

    case 'image': {
      const fit = block.fit
      if (fit !== 'object' && fit !== 'bleed') {
        fail(where, `"fit" must be "object" or "bleed" (received ${JSON.stringify(fit)})`)
      }
      const src = str(block, 'src', where)
      if (!src.startsWith('/')) {
        fail(where, `"src" must be a root-relative path under /public (received "${src}")`)
      }
      const caption = block.caption
      if (caption !== undefined && (typeof caption !== 'string' || caption.trim() === '')) {
        fail(where, '"caption" must be a non-empty string or omitted')
      }
      return {
        type,
        src,
        alt: str(block, 'alt', where),
        fit,
        ...(caption === undefined ? {} : { caption: caption as string }),
      }
    }
    case 'cards':
    case 'steps':
      return { type, items: pairs(block, 'items', 'title', 'text', where) }
    case 'dosdonts': {
      const labels: { doTitle?: string; dontTitle?: string } = {}
      for (const key of ['doTitle', 'dontTitle'] as const) {
        const label = block[key]
        if (label === undefined) continue
        if (typeof label !== 'string' || label.trim() === '') {
          fail(where, `"${key}" must be a non-empty string or omitted`)
        }
        labels[key] = label
      }
      return {
        type,
        dos: strArray(block, 'dos', where),
        donts: strArray(block, 'donts', where),
        ...labels,
      }
    }
    case 'table': {
      const head = strArray(block, 'head', where)
      const rowsValue = block.rows
      if (!Array.isArray(rowsValue) || rowsValue.length === 0) {
        fail(where, '"rows" must be a non-empty array of string arrays')
      }
      const rows = rowsValue.map((row, r) => {
        if (!Array.isArray(row) || row.length !== head.length || row.some((c) => typeof c !== 'string' || c.trim() === '')) {
          fail(where, `rows[${r}] must be ${head.length} non-empty strings`)
        }
        return row as string[]
      })
      const caption = block.caption
      if (caption !== undefined && (typeof caption !== 'string' || caption.trim() === '')) {
        fail(where, '"caption" must be a non-empty string or omitted')
      }
      return { type, head, rows, ...(caption === undefined ? {} : { caption: caption as string }) }
    }
    case 'faq':
      return {
        type,
        items: pairs(block, 'items', 'q', 'a', where).map((item) => ({ q: item.q, a: item.a })),
      }
    default:
      fail(
        where,
        `unknown block "type": ${JSON.stringify(type)}. Valid types are p, h2, list, quote, callout, stats, image, cards, steps, dosdonts, table, faq`
      )
  }
}

function parseCover(value: unknown, where: string): ArticleCover | null {
  if (value === null || value === undefined) return null

  const cover = asRecord(value, `${where} cover`)
  const fit = cover.fit
  if (fit !== 'object' && fit !== 'bleed') {
    fail(`${where} cover`, `"fit" must be "object" or "bleed" (received ${JSON.stringify(fit)})`)
  }

  const src = str(cover, 'src', `${where} cover`)
  if (!src.startsWith('/')) {
    fail(`${where} cover`, `"src" must be a root-relative path under /public (received "${src}")`)
  }

  // Required rather than optional: a cover with no alt text is either an
  // accessibility bug or a decorative image that should not be a cover.
  return { src, alt: str(cover, 'alt', `${where} cover`), fit }
}

function parseArticle(value: unknown, index: number): Article {
  const entry = asRecord(value, `entry ${index}`)
  const slug = str(entry, 'slug', `entry ${index}`)
  const where = `"${slug}"`

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    fail(where, '"slug" must be lowercase words separated by single hyphens')
  }

  const category = entry.category
  if (typeof category !== 'string' || !ARTICLE_CATEGORIES.includes(category as ArticleCategory)) {
    fail(
      where,
      `"category" must be one of ${ARTICLE_CATEGORIES.join(', ')} (received ${JSON.stringify(category)})`
    )
  }

  const date = str(entry, 'date', where)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date).getTime())) {
    fail(where, `"date" must be a valid ISO date, YYYY-MM-DD (received "${date}")`)
  }

  const updated = entry.updated
  if (
    updated !== undefined &&
    (typeof updated !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(updated) ||
      Number.isNaN(new Date(updated).getTime()) ||
      updated < date)
  ) {
    fail(where, `"updated" must be a valid ISO date on or after "date", or omitted (received ${JSON.stringify(updated)})`)
  }

  const featured = entry.featured
  if (featured !== undefined && typeof featured !== 'boolean') {
    fail(where, '"featured" must be true, false, or omitted')
  }

  const shareImage = entry.shareImage
  if (shareImage !== undefined && (typeof shareImage !== 'string' || !shareImage.startsWith('/'))) {
    fail(where, '"shareImage" must be a root-relative path under /public, or omitted')
  }

  const content = entry.content
  if (!Array.isArray(content) || content.length === 0) {
    fail(where, '"content" must be a non-empty array of blocks')
  }

  return {
    slug,
    title: str(entry, 'title', where),
    excerpt: str(entry, 'excerpt', where),
    category: category as ArticleCategory,
    date,
    ...(updated === undefined ? {} : { updated: updated as string }),
    cover: parseCover(entry.cover, where),
    author: str(entry, 'author', where),
    ...(featured === undefined ? {} : { featured }),
    ...(shareImage === undefined ? {} : { shareImage: shareImage as string }),
    takeaways: strArray(entry, 'takeaways', where),
    content: content.map((block, i) => parseBlock(block, `${where} content[${i}]`)),
  }
}

function parseArticles(value: unknown): Article[] {
  if (!Array.isArray(value)) {
    throw new Error('src/data/articles.json — the file must contain a top-level array')
  }

  const parsed = value.map(parseArticle)

  // A duplicate slug would mean two articles sharing one URL, and
  // `generateStaticParams` would emit the route twice.
  const seen = new Set<string>()
  parsed.forEach((article) => {
    if (seen.has(article.slug)) {
      fail(`"${article.slug}"`, 'duplicate "slug" — every article needs a unique one')
    }
    seen.add(article.slug)
  })

  // More than one `featured: true` is ambiguous: `getFeaturedArticle` takes the
  // first, so the others would silently vanish from the archive grid.
  const featured = parsed.filter((article) => article.featured)
  if (featured.length > 1) {
    throw new Error(
      `src/data/articles.json — only one article may set "featured": true, found ${featured.length} (${featured
        .map((article) => article.slug)
        .join(', ')})`
    )
  }

  return parsed
}

export const articles: Article[] = parseArticles(rawArticles)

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

/** The next and previous entries in publication order, for article footers. */
export function getAdjacentArticles(article: Article): {
  previous?: Article
  next?: Article
} {
  const ordered = getArticles()
  const index = ordered.findIndex((entry) => entry.slug === article.slug)
  if (index === -1) return {}
  return {
    // `ordered` is newest first, so the newer neighbour sits at a lower index.
    next: ordered[index - 1],
    previous: ordered[index + 1],
  }
}

/** Categories that actually have at least one article, in canonical order. */
export function getUsedCategories(): ArticleCategory[] {
  return ARTICLE_CATEGORIES.filter((category) =>
    articles.some((article) => article.category === category)
  )
}

/** How many articles carry a given category. Drives the archive filter counts. */
export function countByCategory(category: ArticleCategory): number {
  return articles.filter((article) => article.category === category).length
}

/**
 * Estimated reading time in whole minutes, derived from the body rather than
 * stored, so it cannot drift out of sync when an article is edited. 200 words
 * per minute is the conventional figure for online prose.
 */
export function getReadingMinutes(article: Article): number {
  const words = article.content.reduce((total, block) => {
    switch (block.type) {
      case 'p':
      case 'h2':
      case 'quote':
        return total + block.text.split(/\s+/).length
      case 'list':
        return total + block.items.join(' ').split(/\s+/).length
      case 'callout':
        return total + `${block.title} ${block.text}`.split(/\s+/).length
      case 'image':
        return total
      case 'cards':
      case 'steps':
        return total + block.items.map((item) => `${item.title} ${item.text}`).join(' ').split(/\s+/).length
      case 'dosdonts':
        return total + [...block.dos, ...block.donts].join(' ').split(/\s+/).length
      case 'table':
        return total + [...block.head, ...block.rows.flat()].join(' ').split(/\s+/).length
      case 'faq':
        return total + block.items.map((item) => `${item.q} ${item.a}`).join(' ').split(/\s+/).length
      case 'stats':
        return (
          total +
          block.items.map((item) => `${item.value} ${item.label}`).join(' ').split(/\s+/)
            .length
        )
    }
  }, 0)

  return Math.max(1, Math.round(words / 200))
}

/**
 * The `h2` blocks of an article, with anchor ids, for the in-article contents
 * rail. Ids are derived from the heading text so a link stays valid as long as
 * the heading does.
 */
export function getArticleSections(
  article: Article
): { id: string; text: string }[] {
  return article.content
    .filter((block): block is { type: 'h2'; text: string } => block.type === 'h2')
    .map((block) => ({ id: slugifyHeading(block.text), text: block.text }))
}

/** Every Q&A pair in an article's `faq` blocks, for FAQPage structured data. */
export function getArticleFaqs(article: Article): { q: string; a: string }[] {
  return article.content.flatMap((block) => (block.type === 'faq' ? block.items : []))
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

/**
 * `2026-08-18` → `18 August 2026`.
 *
 * Formatted by hand rather than with `toLocaleDateString` so the output cannot
 * drift with the runtime locale.
 */
export function formatArticleDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  if (!year || !month || !day) return iso
  return `${day} ${MONTHS[month - 1]} ${year}`
}
