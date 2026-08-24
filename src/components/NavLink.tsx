'use client'
import Link from 'next/link'
import type { NavEntry } from '@/lib/navigation'
import { announceDestination, parseDestination } from '@/lib/nav-destination'

/**
 * One navigation entry — header dropdown, mobile accordion or footer column.
 *
 * Both states use the caller's single `className`, so a placeholder cannot
 * drift visually from a real link.
 *
 * Entries whose destination is not built yet are declared with `href: null` in
 * the navigation source of truth and render as a plain span: not navigable and
 * not in the tab order, so nothing points at a URL that would 404. It stays a
 * `<span>` rather than a disabled `<button>` because there is no action to
 * perform — announcing it as a control would promise behaviour it does not have.
 */
export default function NavLink({
  item,
  className,
  onNavigate,
}: {
  item: NavEntry
  className: string
  onNavigate?: () => void
}) {
  const { href, label } = item

  if (!href) {
    return <span className={className}>{label}</span>
  }

  const destination = parseDestination(href)

  return (
    <Link
      href={href}
      // `SmoothScroll` places every navigation-link arrival — see
      // `lib/nav-destination.ts` for why the router's own scroll cannot do it.
      scroll={destination ? false : undefined}
      onClick={(event) => {
        onNavigate?.()

        // A modified click opens the destination elsewhere, so this page must
        // not move: announcing would scroll the tab the visitor is staying on.
        const opensElsewhere =
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
        if (!destination || opensElsewhere) return

        if (destination.path === window.location.pathname) {
          // A fragment on the page already shown needs no routing at all, and
          // routing it produces a wrong URL: asked for `/#markets` while the
          // URL reads `/#faq`, the App Router pushes `/#faq#markets`. Write the
          // URL the way a plain anchor would — `pushState` is supported by the
          // router and keeps `usePathname` in sync — and announce the scroll.
          if (destination.hash) {
            event.preventDefault()
            window.history.pushState(null, '', destination.path + destination.hash)
            announceDestination(destination)
          }
          // A plain link to the page already shown has nothing to do.
          return
        }

        announceDestination(destination)
      }}
      className={className}
    >
      {label}
    </Link>
  )
}
