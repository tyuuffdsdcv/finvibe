import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/page-metadata'

/**
 * `page.tsx` is a Client Component, which cannot export `metadata`, so this
 * segment layout supplies it. Without it the route inherited the home page's
 * title and `canonical: '/'` while staying indexable.
 *
 * The live partner portal is partner.finvibescapital.com; this route is not
 * meant to rank, so it is `noindex`. `follow` stays on so links still pass.
 * Renders `children` untouched and adds no DOM of its own.
 */
export const metadata: Metadata = {
  ...buildPageMetadata({
    path: '/ib-portal/register',
    title: 'IB Partner Registration | FinVibe Capital',
    description: 'Register as a FinVibe Capital introducing broker (IB) partner.',
  }),
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
}

export default function IbPortalRegisterLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
