import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import About from '@/components/About'
import Markets from '@/components/Markets'
import Stats from '@/components/Stats'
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
        <Ticker />
        <About />
        <Markets />
        <Stats />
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
