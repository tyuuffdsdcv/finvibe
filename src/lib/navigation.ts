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

/** Shape as authored in `text.json`: `href` is null while a destination is pending. */
interface RawNavLink {
  label: string
  href: string | null
}

/** A entry that survived filtering, so its destination is known to exist. */
export interface NavLink {
  label: string
  href: string
}

interface RawNavMenu {
  id: string
  label: string
  items: RawNavLink[]
}

/** A header dropdown. `id` backs the `aria-controls` / panel `id` pairing. */
export interface NavMenu {
  id: string
  label: string
  items: NavLink[]
}

interface RawFooterColumn {
  id: string
  title: string
  links: RawNavLink[]
}

/** A footer link column. `id` backs the heading / `aria-labelledby` pairing. */
export interface FooterColumn {
  id: string
  title: string
  links: NavLink[]
}

/**
 * Drops entries whose destination has not been built yet.
 *
 * Pending entries are withheld from the rendered navigation entirely rather
 * than shown as inert grey text, which reads as a broken link. They stay in
 * `text.json` so the approved structure is preserved in one place; filling in
 * an `href` there is all it takes to publish one — no component change.
 */
const linked = (links: RawNavLink[]): NavLink[] =>
  links.filter((link): link is NavLink => typeof link.href === 'string')

/** An MT5 download button. Every URL already shipped in the previous footer. */
export interface DownloadLink {
  icon: 'windows' | 'android' | 'apple'
  label: string
  href: string
}

export const HEADER_MENUS: NavMenu[] = (t.navbar.menus as RawNavMenu[])
  .map((menu) => ({ ...menu, items: linked(menu.items) }))
  .filter((menu) => menu.items.length > 0)

/**
 * Header entries that are not dropdowns. Education is the only one and has no
 * destination yet, so this is currently empty.
 */
export const HEADER_LINKS: NavLink[] = linked(t.navbar.standalone as RawNavLink[])

/** Columns left with no linked entries are dropped rather than rendered empty. */
export const FOOTER_COLUMNS: FooterColumn[] = (t.footer.navCols as RawFooterColumn[])
  .map((col) => ({ ...col, links: linked(col.links) }))
  .filter((col) => col.links.length > 0)

export const MT5_DOWNLOADS = t.footer.mt5.buttons as DownloadLink[]

/** Client area — a separate deployment, so these are always external anchors. */
export const ACCOUNT_URLS = {
  login: 'https://my.finvibescapital.com/login',
  register: 'https://my.finvibescapital.com/register',
} as const
