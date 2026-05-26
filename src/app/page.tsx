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

export default function Home() {
  return (
    <>
      <Navbar />
      <LockGate>
        <main>
          <Hero />
          <About />
          <Markets />
          <LiveRates />
          <Pricing />
          <KeySection />
          <CircuitSection />
          <WhyFinVibe />
          <ReutersNews />
          <Partners />
          <CTA />
          <RiskDisclaimer />
        </main>
        <Footer />
      </LockGate>
    </>
  )
}
