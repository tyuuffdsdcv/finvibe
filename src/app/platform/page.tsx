import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PlatformHero from '@/components/platform/PlatformHero'
import WhatIsMT5 from '@/components/platform/WhatIsMT5'
import CoreServices from '@/components/platform/CoreServices'
import MT5Ecosystem from '@/components/platform/MT5Ecosystem'
import WhyMT5 from '@/components/platform/WhyMT5'
import GetStarted from '@/components/platform/GetStarted'
import RealityCheck from '@/components/platform/RealityCheck'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import PlatformFAQ from '@/components/platform/PlatformFAQ'
import t from '@/data/text.json'
import JsonLd from '@/components/JsonLd'
import {
  buildWebPageSchema,
  buildBreadcrumbSchema,
  mt5ServiceSchema,
  buildFaqSchema,
} from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/platform',
  title: t.platform.meta.title,
  description: t.platform.meta.description,
  // The full description runs to 155 characters; trimmed for social cards,
  // which clip earlier than search snippets.
  socialDescription:
    'Trade with MetaTrader 5 at FinVibe Capital — multi-asset markets, advanced charting and algorithmic trading in one terminal.',
})

const jsonLd = [
  buildWebPageSchema({
    path: '/platform',
    name: t.platform.meta.title,
    description: t.platform.meta.description,
  }),
  mt5ServiceSchema,
  buildBreadcrumbSchema([{ name: 'Platform', path: '/platform' }]),
  buildFaqSchema('/platform', t.platform.faq.items),
]

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <PlatformHero />
        <WhatIsMT5 />
        <CoreServices />
        <MT5Ecosystem />
        <WhyMT5 />
        <GetStarted />
        <RealityCheck />
        <PlatformFAQ />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
