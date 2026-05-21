import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactSection from '@/components/contact/ContactSection'

export const metadata: Metadata = {
  title: 'Contact Us — FinVibe Capital',
  description:
    'Get in touch with FinVibe Capital. Visit us at Rodney Court Building, Rodney Bay, Saint Lucia, or send us a message.',
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
