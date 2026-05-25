import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RegisterSection from '@/components/register/RegisterSection'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'

export const metadata: Metadata = {
  title: 'Register - FinVibe Capital',
  description:
    'Login or open a real or demo trading account with FinVibe Capital.',
}

export default function RegisterPage() {
  return (
    <>
      <Navbar />
      <main>
        <RegisterSection />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
