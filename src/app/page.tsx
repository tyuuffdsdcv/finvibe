import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Markets from '@/components/Markets'
import Pricing from '@/components/Pricing'
import KeySection from '@/components/KeySection'
import CircuitSection from '@/components/CircuitSection'
import WhyFinVibe from '@/components/WhyFinVibe'
import Platform from '@/components/Platform'
import ParticleField from '@/components/ParticleField'
import CTA from '@/components/CTA'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Markets />
        <Pricing />
        <KeySection />
        <CircuitSection />
        <WhyFinVibe />
        <Platform />
        <ParticleField />
        <CTA />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
