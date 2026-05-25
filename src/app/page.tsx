import LockGate from '@/components/LockGate'
import Navbar from '@/components/Navbar'
import Hero from '@/components/old-hero'
import About from '@/components/About'
import Markets from '@/components/Markets'
import Pricing from '@/components/Pricing'
import KeySection from '@/components/KeySection'
import CircuitSection from '@/components/CircuitSection'
import WhyFinVibe from '@/components/WhyFinVibe'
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
          <Pricing />
          <KeySection />
          <CircuitSection />
          <WhyFinVibe />
          <Partners />
          <CTA />
          <RiskDisclaimer />
        </main>
        <Footer />
      </LockGate>
    </>
  )
}
