import t from '@/data/text.json'

/**
 * Typed view over the header/footer navigation defined in `src/data/text.json`.
 *
 * The JSON is the single source of truth for labels and destinations; this
 * module only supplies the types, because TypeScript infers a JSON literal's
 * `href` as `string` in arrays where every entry is linked and as `null` in
 * arrays where none are. Widening both to `string | null` here lets `Navbar`
 * and `Footer` share one render path for linked and not-yet-built entries.
 *
 * ── Destination policy ──────────────────────────────────────────────────────
 * Every `href` below resolves to a route or in-page anchor that exists today.
 * Entries whose destination has not been built carry `href: null` and render as
 * plain text — never as `href="#"`, and never as a link to a page that would
 * 404. Adding the real path to `text.json` is all that is needed to turn one
 * into a link; no component change is required.
 *
 * ── Interim mappings ────────────────────────────────────────────────────────
 * These point at the closest existing destination that genuinely covers the
 * label, pending dedicated routes:
 *
 *   Markets → Forex / Metals / Commodities / Shares / Indices
 *     all → `/#markets`, the home-page Markets section, which describes all
 *     five instrument categories (`text.json → markets.items`). Per-card
 *     anchors were deliberately not added: those cards live inside a GSAP
 *     `ScrollTrigger` pinned horizontal track, and a fragment jump into a
 *     transformed, pinned element fights the pin.
 *
 *   Platform → WebTrader / Mobile App
 *     both → `/platform#core-services`, whose "Multi-Device Access" service
 *     names the Web Terminal and the iOS/Android apps explicitly.
 *
 *   Accounts → Standard / VIP / Raw / Islamic / Compare
 *     all → `/#accounts`, the home-page account-types section, whose four
 *     plans are exactly Standard, Advance VIP, RAW and Standard Islamic
 *     (`text.json → pricing.plans`). The section is a side-by-side table, so
 *     it doubles as the "Compare" destination.
 *
 *   Company → About Us
 *     → `/mission`, the only page carrying company background. It shares a
 *     destination with Mission & Vision until a dedicated `/about` exists.
 *
 *   Platforms → Download (footer)
 *     → `/platform#get-started`, the step that covers downloading MT5 for
 *     desktop, mobile and web.
 *
 * NOTE: home-page anchors (`/#markets`, `/#accounts`, `/#faq`) scroll correctly
 * when the visitor is already on the home page. Arriving from another route
 * lands them on the LockGate splash, which holds `body { overflow: hidden }`
 * until it is dismissed, so the browser cannot apply the fragment scroll. See
 * the phase-1 report; resolving it means either persisting the gate or shipping
 * the real routes, both of which are out of scope here.
 */

/**
 * A navigation entry, as authored in `text.json`.
 *
 * `href: null` means the destination is not built yet. Header and footer alike
 * still render the entry — as a non-navigating placeholder — so the approved
 * structure stays visible in full and nothing points at a URL that would 404.
 * Filling in an `href` in `text.json` turns one into a real link with no
 * component change.
 */
export interface NavEntry {
  label: string
  href: string | null
}

/** A header dropdown. `id` backs the `aria-controls` / panel `id` pairing. */
export interface NavMenu {
  id: string
  label: string
  items: NavEntry[]
}

/** A footer link column. `id` backs the heading / `aria-labelledby` pairing. */
export interface FooterColumn {
  id: string
  title: string
  links: NavEntry[]
}

/** An MT5 download button. Every URL already shipped in the previous footer. */
export interface DownloadLink {
  icon: 'windows' | 'android' | 'apple'
  label: string
  href: string
}

/**
 * Every approved dropdown and entry, unfiltered. Nothing is hidden.
 *
 * The header is dropdowns only — there are no standalone top-level entries.
 */
export const HEADER_MENUS = t.navbar.menus as NavMenu[]

/**
 * The complete approved footer structure, unfiltered — every column and every
 * entry, including those whose page does not exist yet. Nothing is hidden.
 */
export const FOOTER_COLUMNS = t.footer.navCols as FooterColumn[]

export const MT5_DOWNLOADS = t.footer.mt5.buttons as DownloadLink[]

/** Client area — a separate deployment, so these are always external anchors. */
export const ACCOUNT_URLS = {
  login: 'https://my.finvibescapital.com/login',
  register: 'https://my.finvibescapital.com/register',
} as const
