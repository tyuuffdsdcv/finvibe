import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/page-metadata'

/**
 * `page.tsx` is a Client Component, so its title, description and canonical
 * live here. The `noindex` comes from `src/app/ib-portal/layout.tsx` and is
 * restated so this route's metadata cannot re-open it.
 */
export const metadata: Metadata = {
  ...buildPageMetadata({
    path: '/ib-portal/login',
    title: 'IB Partner Login - FinVibe Capital',
    description: 'Sign in to the FinVibe Capital Introducing Broker partner portal.',
  }),
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
