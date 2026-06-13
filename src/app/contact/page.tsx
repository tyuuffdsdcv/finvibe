import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/contact/ContactSection'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import t from '@/data/text.json'

export const metadata: Metadata = {
  title: t.contact.meta.title,
  description: t.contact.meta.description,
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactSection />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
