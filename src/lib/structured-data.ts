import t from '@/data/text.json'
import { SOCIAL_LINKS } from '@/lib/navigation'

/**
 * Site-wide Schema.org structured data.
 *
 * Every value below is derived from content that already exists in the
 * codebase (`src/data/text.json`, `src/lib/navigation.ts` or
 * `src/app/layout.tsx` metadata).
 * Nothing here is invented — see README notes in the Task 2 report for the
 * list of business facts that are still missing (founder, licence).
 */

/** Must stay in sync with `metadataBase` in `src/app/layout.tsx`. */
export const SITE_URL = 'https://www.finvibescapital.com'

/** Brand name as used in `metadata.openGraph.siteName`. */
export const SITE_NAME = 'FinVibe Capital'

/** Registered entity name, as stated in the restricted-regions disclaimer. */
export const LEGAL_NAME = 'Fin Vibes Capital Limited'

/** Stable node identifiers so nodes can cross-reference instead of duplicating. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

/* ── Minimal structural typing ──────────────────────────────────────────── */

type SchemaPrimitive = string | number | boolean
export type SchemaValue = SchemaPrimitive | SchemaNode | SchemaValue[]

export interface SchemaNode {
  '@type'?: string | string[]
  '@id'?: string
  [key: string]: SchemaValue | undefined
}

/** A top-level node, ready to be serialised into a `<script>` tag. */
export type SchemaDocument = SchemaNode & { '@context': 'https://schema.org' }

/** A pointer to another node in the graph, keyed by its `@id`. */
const ref = (id: string): SchemaNode => ({ '@id': id })

/** The logo filename contains spaces, so the path must be percent-encoded. */
const LOGO_URL = `${SITE_URL}${encodeURI('/logo/Logo _Acid Green-1.svg')}`

/* ── Contact details pulled from the existing contact page content ──────── */

const contactHref = (label: string): string =>
  t.contact.info.find((entry) => entry.label === label)?.href ?? ''

/** "(758) 731-0235" → "+17587310235" (taken from the existing `tel:` href). */
const TELEPHONE = contactHref('Phone').replace(/^tel:/, '')
const EMAIL = contactHref('Email').replace(/^mailto:/, '')

/**
 * Source string: "Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia"
 * Decomposed faithfully — no part is inferred beyond the ISO country code.
 */
const POSTAL_ADDRESS: SchemaNode = {
  '@type': 'PostalAddress',
  streetAddress: 'Ground Floor, Rodney Court Building',
  addressLocality: 'Rodney Bay',
  addressRegion: 'Gros Islet',
  addressCountry: 'LC',
}

/* ── Organization / FinancialService ────────────────────────────────────── */

/**
 * `FinancialService` is a subtype of `LocalBusiness` → `Organization`, so a
 * single node satisfies both the Organization and FinancialService
 * requirements without emitting duplicate entities.
 */
export const organizationSchema: SchemaDocument = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  description:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: LOGO_URL,
    contentUrl: LOGO_URL,
    caption: SITE_NAME,
  },
  image: ref(`${SITE_URL}/#logo`),
  address: POSTAL_ADDRESS,
  telephone: TELEPHONE,
  email: EMAIL,
  /** The official profiles the footer links to, so both always agree. */
  sameAs: SOCIAL_LINKS.map((social) => social.href),
  areaServed: {
    '@type': 'Place',
    name: 'Worldwide, excluding restricted jurisdictions',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    telephone: TELEPHONE,
    email: EMAIL,
    availableLanguage: 'en',
  },
  /** Instrument categories, sourced from `text.json → markets.items`. */
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tradable Instruments',
    itemListElement: t.markets.items.map((item) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: item.name,
        description: item.desc,
        provider: ref(ORGANIZATION_ID),
      },
    })),
  },
}

/* ── WebSite ────────────────────────────────────────────────────────────── */

export const webSiteSchema: SchemaDocument = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  publisher: ref(ORGANIZATION_ID),
  inLanguage: 'en',
}

/* ── Per-page builders ──────────────────────────────────────────────────── */

/**
 * `CollectionPage` is used by routes whose purpose is to aggregate links rather
 * than to hold their own prose — `/news`, which lists third-party headlines, and
 * `/articles`, which indexes the archive.
 */
type WebPageType = 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'

interface WebPageOptions {
  path: string
  name: string
  description: string
  type?: WebPageType
}

/**
 * A `WebPage` (or subtype) tied to the site and organisation by reference,
 * so no entity is described twice across the graph.
 */
export function buildWebPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
}: WebPageOptions): SchemaDocument {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    isPartOf: ref(WEBSITE_ID),
    about: ref(ORGANIZATION_ID),
    inLanguage: 'en',
  }
}

interface Crumb {
  name: string
  path: string
}

/** Breadcrumbs always start at the home page, per Google's guidance. */
export function buildBreadcrumbSchema(trail: Crumb[]): SchemaDocument {
  const crumbs: Crumb[] = [{ name: 'Home', path: '/' }, ...trail]

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${SITE_URL}${trail[trail.length - 1]?.path ?? '/'}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  }
}

/* ── FAQPage ────────────────────────────────────────────────────────────── */

interface FaqEntry {
  q: string
  a: string
}

/**
 * Builds a `FAQPage` node from questions defined in the keyword map.
 * Only emit this where the visible page renders the same Q&A — Google requires
 * the marked-up content to be present on the page.
 */
export function buildFaqSchema(path: string, entries: readonly FaqEntry[]): SchemaDocument {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}${path}#faq`,
    isPartOf: ref(`${SITE_URL}${path}#webpage`),
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: entry.a,
      },
    })),
  }
}

/* ── Articles ───────────────────────────────────────────────────────────── */

/** The archive itself, as one `Blog` entity that every posting belongs to. */
export const ARTICLES_ID = `${SITE_URL}/articles#blog`

interface BlogOptions {
  name: string
  description: string
}

/**
 * The `/articles` archive.
 *
 * Emitted unconditionally now that the store holds real editorial content. The
 * previous `/blog` route deliberately withheld this node while every entry was
 * placeholder copy; those placeholders were replaced in `src/data/articles.ts`,
 * so there is no longer an article being described that does not exist.
 */
export function buildBlogSchema({ name, description }: BlogOptions): SchemaDocument {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': ARTICLES_ID,
    url: `${SITE_URL}/articles`,
    name,
    description,
    isPartOf: ref(WEBSITE_ID),
    publisher: ref(ORGANIZATION_ID),
    inLanguage: 'en',
  }
}

interface BlogPostingOptions {
  slug: string
  title: string
  description: string
  /** ISO `YYYY-MM-DD`. */
  date: string
  /** ISO `YYYY-MM-DD` of the last change to the copy. Defaults to `date`. */
  updated?: string
  author: string
  section: string
  /** Absolute or root-relative path to the cover image, when the entry has one. */
  image?: string
  /** Reading time in minutes, expressed as an ISO 8601 duration. */
  readingMinutes?: number
}

/** A `BlogPosting` for one published article. */
export function buildBlogPostingSchema({
  slug,
  title,
  description,
  date,
  updated,
  author,
  section,
  image,
  readingMinutes,
}: BlogPostingOptions): SchemaDocument {
  const url = `${SITE_URL}/articles/${slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: title,
    description,
    datePublished: date,
    dateModified: updated ?? date,
    articleSection: section,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}#webpage` },
    author: { '@type': 'Organization', name: author },
    publisher: ref(ORGANIZATION_ID),
    isPartOf: ref(ARTICLES_ID),
    inLanguage: 'en',
    ...(image ? { image: `${SITE_URL}${image}` } : {}),
    ...(readingMinutes ? { timeRequired: `PT${readingMinutes}M` } : {}),
  }
}

interface ListEntry {
  path: string
  name: string
}

/**
 * An `ItemList` naming the archive's entries in the order the page renders them.
 *
 * Each element is a bare URL reference rather than an inlined article, because
 * the full `BlogPosting` for each one is emitted on its own page. Repeating it
 * here would describe the same entity twice in the graph.
 */
export function buildItemListSchema(
  id: string,
  entries: readonly ListEntry[]
): SchemaDocument {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': id,
    numberOfItems: entries.length,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    itemListElement: entries.map((entry, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: entry.name,
      url: `${SITE_URL}${entry.path}`,
    })),
  }
}

/* ── Service (MT5 trading platform) ─────────────────────────────────────── */

/**
 * Describes the MetaTrader 5 offering presented on `/platform`.
 * Name and description reuse the page's existing metadata.
 */
export const mt5ServiceSchema: SchemaDocument = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE_URL}/platform#service`,
  name: t.platform.meta.title,
  description: t.platform.meta.description,
  serviceType: 'Online trading platform',
  provider: ref(ORGANIZATION_ID),
  url: `${SITE_URL}/platform`,
  areaServed: {
    '@type': 'Place',
    name: 'Worldwide, excluding restricted jurisdictions',
  },
}
