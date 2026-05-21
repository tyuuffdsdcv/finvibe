import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MissionHero from '@/components/mission/MissionHero'
import MissionStatement from '@/components/mission/MissionStatement'
import MissionBuilt from '@/components/mission/MissionBuilt'
import MissionValues from '@/components/mission/MissionValues'
import RiskDisclaimer from '@/components/mission/RiskDisclaimer'
import RestrictedRegions from '@/components/mission/RestrictedRegions'

export const metadata: Metadata = {
  title: 'Mission & Values — FinVibe Capital',
  description:
    'Our mission is to empower traders with the tools, speed, and confidence they need to succeed in fast-moving financial markets.',
}

export default function MissionPage() {
  return (
    <>
      <Navbar />
      <main>
        <MissionHero />
        <MissionStatement />
        <MissionBuilt />
        <MissionValues />
        <RiskDisclaimer />
        <RestrictedRegions />
      </main>
      <Footer />
    </>
  )
}
