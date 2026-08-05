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
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema } from '@/lib/structured-data'

const jsonLd = buildWebPageSchema({
  path: '/',
  name: 'FinVibe Capital | Unlock Strategic Growth',
  description:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
})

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
          <RiskDisclaimer />
        </main>
        <Footer />
      </LockGate>
    </>
  )
}
