/**
 * Fragment destinations, announced by navigation links and honoured by
 * `SmoothScroll`.
 *
 * ── Why the router cannot own this ──────────────────────────────────────────
 * The App Router applies a fragment once, during the incoming page's mount.
 * On the home page that is far too early:
 *
 *   • the LockGate splash holds `body { overflow: hidden }`, so the scroll is
 *     simply dropped for anyone arriving from another route; and
 *   • the page mounts *already scrolled deep* — which crashed it outright.
 *     GSAP builds the pinned Markets track and the CircuitSection triggers on
 *     mount, and creating a ScrollTrigger below an as-yet-unbuilt pin sends
 *     ScrollTrigger into a nested refresh of a half-initialised trigger
 *     (`_triggers[i].end` on `undefined`). Every `/#faq` arrival took the whole
 *     home page down to "This page couldn't load".
 *
 * So fragment links are rendered with `scroll={false}`: the page always mounts
 * at the top, GSAP builds its triggers against a normal layout, and the scroll
 * happens afterwards — from `SmoothScroll`, which holds the destination until
 * the layout settles and the splash has lifted.
 *
 * ── Why a click also announces ──────────────────────────────────────────────
 * `SmoothScroll` re-arms on every route arrival, which covers cross-page links.
 * Same-page fragment links have no arrival to react to: the App Router changes
 * the URL with `history.pushState`, which fires no `hashchange`, and `pathname`
 * is unchanged. Clicking Accounts → Standard and then Accounts → VIP would move
 * nothing at all. The click therefore announces the destination directly.
 */

/** Detail carried by {@link HASH_DESTINATION_EVENT}. */
export interface HashDestination {
  /** Pathname the fragment belongs to, so a same-page click can act at once. */
  path: string
  /** The fragment, including its leading `#`. */
  hash: string
}

export const HASH_DESTINATION_EVENT = 'finvibe:hash-destination'

/**
 * Split an internal href into its path and fragment.
 *
 * Returns `null` for anything without a usable fragment — plain routes, which
 * keep the router's own scroll-to-top, and external or `mailto:` hrefs.
 */
export function parseHashDestination(href: string): HashDestination | null {
  if (!href.startsWith('/')) return null

  const index = href.indexOf('#')
  if (index === -1 || index === href.length - 1) return null

  return {
    // `/#accounts` has an empty path segment and means the home page.
    path: href.slice(0, index) || '/',
    hash: href.slice(index),
  }
}

/** Tell `SmoothScroll` where this click is meant to end up. */
export function announceHashDestination(destination: HashDestination) {
  window.dispatchEvent(
    new CustomEvent<HashDestination>(HASH_DESTINATION_EVENT, { detail: destination })
  )
}
