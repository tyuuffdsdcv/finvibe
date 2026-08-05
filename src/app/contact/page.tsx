import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/contact/ContactSection'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import t from '@/data/text.json'
import JsonLd from '@/components/JsonLd'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/contact',
  title: t.contact.meta.title,
  description: t.contact.meta.description,
})

const jsonLd = [
  buildWebPageSchema({
    path: '/contact',
    name: t.contact.meta.title,
    description: t.contact.meta.description,
    type: 'ContactPage',
  }),
  buildBreadcrumbSchema([{ name: 'Contact', path: '/contact' }]),
]

export default function ContactPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <ContactSection />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
