import t from '@/data/text.json'

/**
 * Site-wide Schema.org structured data.
 *
 * Every value below is derived from content that already exists in the
 * codebase (`src/data/text.json` or `src/app/layout.tsx` metadata).
 * Nothing here is invented — see README notes in the Task 2 report for the
 * list of business facts that are still missing (sameAs, founder, licence).
 */

/** Must stay in sync with `metadataBase` in `src/app/layout.tsx`. */
export const SITE_URL = 'https://finvibescapital.com'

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

type WebPageType = 'WebPage' | 'AboutPage' | 'ContactPage'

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

/* ── Blog ───────────────────────────────────────────────────────────────── */

interface BlogPostingOptions {
  slug: string
  title: string
  description: string
  /** ISO `YYYY-MM-DD`. */
  date: string
  author: string
  section: string
}

/**
 * A `BlogPosting` for one published article.
 *
 * Only ever emitted for articles that are real. Entries flagged `sample` in
 * `src/data/blog.ts` are placeholders, and describing them in structured data
 * would tell search engines and AI systems that an article exists when it does
 * not — so the article route checks that flag before calling this.
 */
export function buildBlogPostingSchema({
  slug,
  title,
  description,
  date,
  author,
  section,
}: BlogPostingOptions): SchemaDocument {
  const url = `${SITE_URL}/blog/${slug}`

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: title,
    description,
    datePublished: date,
    articleSection: section,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${url}#webpage` },
    author: { '@type': 'Organization', name: author },
    publisher: ref(ORGANIZATION_ID),
    isPartOf: ref(`${SITE_URL}/blog#blog`),
    inLanguage: 'en',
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
