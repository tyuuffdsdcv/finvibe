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
 *   Platform → WebTrader
 *     → `/platform#core-services`, whose "Multi-Device Access" service names
 *     the Web Terminal explicitly. `MetaTrader 5` takes the page itself.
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
 * NOTE: every `href` here is placed by `SmoothScroll`, not by the router —
 * `NavLink` renders them with `scroll={false}`. See `lib/nav-destination.ts`
 * for why the router's own fragment scroll both missed the section and, on the
 * home page, crashed it outright.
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
 * An official FinVibe social profile.
 *
 * Unlike `NavEntry`, `href` is non-nullable: a social account either exists and
 * is linked, or it is not listed at all. Only the three profiles FinVibe
 * actually operates are here — the URLs are the brand's own and are not to be
 * inferred or reconstructed, so a new entry means a supplied link, never a
 * guessed one.
 */
export interface SocialLink {
  icon: 'facebook' | 'instagram' | 'youtube'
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

/**
 * The three official FinVibe profiles, in the order they appear in the footer.
 *
 * Declared here rather than in `text.json` for the same reason as
 * `ACCOUNT_URLS` below: these are fixed external brand destinations, not
 * authored site copy, and there is no label to translate or re-word.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/finvibescapital/' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/finvibecapital.official' },
  { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@FinVibe-c2j' },
]

/** Client area — a separate deployment, so these are always external anchors. */
export const ACCOUNT_URLS = {
  login: 'https://my.finvibescapital.com/login',
  register: 'https://my.finvibescapital.com/register',
} as const
