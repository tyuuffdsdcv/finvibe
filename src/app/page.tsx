import LockGate from '@/components/LockGate'
import Navbar from '@/components/Navbar'
import Hero from '@/components/old-hero'
import About from '@/components/About'
import Markets from '@/components/Markets'
import LiveRates from '@/components/LiveRates'
import Pricing from '@/components/Pricing'
import KeySection from '@/components/KeySection'
import CircuitSection from '@/components/CircuitSection'
import WhyFinVibe from '@/components/WhyFinVibe'
import ReutersNews from '@/components/ReutersNews'
import Partners from '@/components/Partners'
import CTA from '@/components/CTA'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import Footer from '@/components/Footer'
import HomeFAQ from '@/components/HomeFAQ'
import JsonLd from '@/components/JsonLd'
import t from '@/data/text.json'
import { buildWebPageSchema, buildFaqSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'
import type { Metadata } from 'next'

export const metadata: Metadata = buildPageMetadata({
  path: '/',
  title: 'Online Trading Platform | FinVibe Capital',
  description:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  socialDescription:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.',
})

const jsonLd = [
  buildWebPageSchema({
    path: '/',
    name: 'Online Trading Platform | FinVibe Capital',
    description:
      'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  }),
  // Mirrors exactly the questions rendered by <HomeFAQ />. The regulation
  // question from the keyword map is intentionally absent from both — see the
  // TODO(compliance) note in HomeFAQ.tsx.
  buildFaqSchema('/', t.homeFaq.items),
]

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <LockGate>
        <main>
          <Hero />
          <LiveRates />
          <About />
          <Markets />
          <Pricing />
          <KeySection />
          <CircuitSection />
          <WhyFinVibe />
          <Partners />
          <CTA />
          <ReutersNews />
          <HomeFAQ />
          <RiskDisclaimer />
        </main>
        <Footer />
      </LockGate>
    </>
  )
}
