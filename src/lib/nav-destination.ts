/**
 * Destinations announced by navigation links and carried out by `SmoothScroll`.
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
 * So navigation links are rendered with `scroll={false}` and `SmoothScroll`
 * places the incoming page itself: first at the top, on the arrival commit and
 * before it is painted, then at the fragment once the layout has settled.
 *
 * ── Why a click announces ───────────────────────────────────────────────────
 * Two things need to be known at the moment of the click, before the URL has
 * been rewritten:
 *
 *   • that the visitor is going somewhere else, so the incoming page can be
 *     started at the top rather than inheriting the offset of the page being
 *     left — an offset the router keeps under `scroll={false}`; and
 *   • which fragment was asked for, because a same-page fragment has no route
 *     arrival to react to: the App Router changes the URL with
 *     `history.pushState`, which fires no `hashchange`, and `pathname` is
 *     unchanged. Clicking Accounts → Standard and then Accounts → VIP would
 *     otherwise move nothing at all.
 *
 * Only navigation-link clicks announce, so history moves (Back / Forward) are
 * left alone and keep the browser's own scroll restoration.
 */

/** Detail carried by {@link NAV_DESTINATION_EVENT}. */
export interface NavDestination {
  /** Pathname being navigated to, so a same-page click can be told apart. */
  path: string
  /** The fragment including its leading `#`, or `null` for a plain route. */
  hash: string | null
}

export const NAV_DESTINATION_EVENT = 'finvibe:nav-destination'

/**
 * Split an internal href into its path and fragment.
 *
 * Returns `null` for anything that is not an in-app route — external links and
 * `mailto:` among them — which keep ordinary browser behaviour.
 */
export function parseDestination(href: string): NavDestination | null {
  if (!href.startsWith('/')) return null

  const index = href.indexOf('#')
  if (index === -1) return { path: href, hash: null }

  return {
    // `/#accounts` has an empty path segment and means the home page.
    path: href.slice(0, index) || '/',
    // A trailing `#` names no element.
    hash: index === href.length - 1 ? null : href.slice(index),
  }
}

/** Tell `SmoothScroll` where this click is meant to end up. */
export function announceDestination(destination: NavDestination) {
  window.dispatchEvent(
    new CustomEvent<NavDestination>(NAV_DESTINATION_EVENT, { detail: destination })
  )
}
