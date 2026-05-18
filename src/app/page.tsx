import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Ticker from '@/components/Ticker'
import About from '@/components/About'
import Markets from '@/components/Markets'
import Stats from '@/components/Stats'
import KeySection from '@/components/KeySection'
import WhyFinVibe from '@/components/WhyFinVibe'
import Platform from '@/components/Platform'
import CTA from '@/components/CTA'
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
        <WhyFinVibe />
        <Platform />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
