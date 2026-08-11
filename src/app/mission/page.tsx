import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import MissionHero from '@/components/mission/MissionHero'
import MissionBuilt from '@/components/mission/MissionBuilt'
import MissionValues from '@/components/mission/MissionValues'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import MissionFAQ from '@/components/mission/MissionFAQ'
import t from '@/data/text.json'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema, buildFaqSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/mission',
  title: t.mission.meta.title,
  description: t.mission.meta.description,
})

const jsonLd = [
  buildWebPageSchema({
    path: '/mission',
    name: t.mission.meta.title,
    description: t.mission.meta.description,
    type: 'AboutPage',
  }),
  buildBreadcrumbSchema([{ name: 'Mission', path: '/mission' }]),
  // Mirrors exactly the questions rendered by <MissionFAQ />. Two mapped
  // questions are intentionally absent from both — see TODO(compliance).
  buildFaqSchema('/mission', t.mission.faq.items),
]

export default function MissionPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <MissionHero />
<MissionBuilt />
        <MissionValues />
        <MissionFAQ />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
