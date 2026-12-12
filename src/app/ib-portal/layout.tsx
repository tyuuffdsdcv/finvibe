import type { Metadata } from 'next'

/**
 * The IB portal login and register screens are Client Components, so they
 * cannot export `metadata`. Without this layout both routes inherited the root
 * layout's home-page title, description and `canonical: '/'`, so search engines
 * saw two extra copies of the home page pointing at `/`.
 *
 * These are account screens for partners, not landing pages, and nothing on
 * the site links to them, so they are kept out of search results. This layout
 * sets `noindex` for every route under /ib-portal; each route's own layout
 * supplies its title, description and self-canonical.
 *
 * It renders `children` untouched and adds no DOM of its own.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function IbPortalLayout({ children }: { children: React.ReactNode }) {
  return children
}
