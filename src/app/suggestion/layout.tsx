import type { Metadata } from 'next'
import t from '@/data/text.json'
import { buildPageMetadata } from '@/lib/page-metadata'

/**
 * `suggestion/page.tsx` is a Client Component, which cannot export `metadata`.
 * This segment layout supplies it instead — without it the route inherited the
 * home page's title, description, canonical and social card verbatim.
 *
 * It renders `children` untouched and adds no DOM of its own.
 */
export const metadata: Metadata = {
  ...buildPageMetadata({
    path: '/suggestion',
    title: `${t.suggestion.headline} - FinVibe Capital`,
    description: t.suggestion.subtext,
  }),

  // This route is a demo and is not intended to appear in search results.
  // Overrides the root layout's `index, follow`; `googleBot` is restated
  // explicitly so the root's permissive directives cannot leak through.
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function SuggestionLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
