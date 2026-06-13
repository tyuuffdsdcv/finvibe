import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MissionHero from '@/components/mission/MissionHero'
import MissionBuilt from '@/components/mission/MissionBuilt'
import MissionValues from '@/components/mission/MissionValues'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import t from '@/data/text.json'

export const metadata: Metadata = {
  title: t.mission.meta.title,
  description: t.mission.meta.description,
}

export default function MissionPage() {
  return (
    <>
      <Navbar />
      <main>
        <MissionHero />
<MissionBuilt />
        <MissionValues />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
