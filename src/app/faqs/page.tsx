import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import RiskNote from '@/components/shared/RiskNote'
import PageCta from '@/components/shared/PageCta'
import FaqHero from '@/components/faqs/FaqHero'
import FaqBrowser from '@/components/faqs/FaqBrowser'
import t from '@/data/text.json'
import { getFaqSchemaEntries } from '@/data/faqs'
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const f = t.faqs

export const metadata: Metadata = buildPageMetadata({
  path: '/faqs',
  title: f.meta.title,
  description: f.meta.description,
  // The search description runs long; social cards clip earlier.
  socialDescription:
    'Fifteen straight answers on accounts, deposits, spreads, leverage, MetaTrader 5 and Islamic accounts at FinVibe Capital.',
})

/**
 * `FAQPage` is built from `getFaqSchemaEntries()`, the same accessor the visible
 * page renders from, so the marked-up answers cannot drift out of sync with the
 * ones on screen — which is Google's requirement for the rich result.
 */
const jsonLd = [
  buildWebPageSchema({
    path: '/faqs',
    name: f.meta.title,
    description: f.meta.description,
  }),
  buildFaqSchema('/faqs', getFaqSchemaEntries()),
  buildBreadcrumbSchema([{ name: 'FAQs', path: '/faqs' }]),
]

export default function FaqsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <FaqHero />
        <FaqBrowser />

        {/* Contextual internal links, matching the pattern used by the FAQ
            sections on the home, platform and mission pages. */}
        <div className="bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 lg:px-24">
            <p className="max-w-3xl font-body text-sm leading-relaxed text-white/50">
              Explore the{' '}
              <Link
                href="/platform"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                MetaTrader 5 trading platform
              </Link>
              , see the{' '}
              <Link
                href="/#markets"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                instruments available to trade
              </Link>
              , compare{' '}
              <Link
                href="/#accounts"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                the four account types
              </Link>
              , read our{' '}
              <Link
                href="/articles"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                trading articles and guides
              </Link>
              , or follow{' '}
              <Link
                href="/news"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                live market news
              </Link>
              .
            </p>
          </div>
        </div>

        <RiskNote text={f.riskWarning} />

        <PageCta
          eyebrow={f.cta.eyebrow}
          heading={f.cta.heading}
          subtext={f.cta.subtext}
          primaryLabel={f.cta.primary}
          primaryHref="/contact"
          secondaryLabel={f.cta.secondary}
          secondaryHref="https://my.finvibescapital.com/register"
        />

        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
