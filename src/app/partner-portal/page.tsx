import type { Metadata } from 'next'
import PartnerPortalLogin from '@/components/partner-portal/PartnerPortalLogin'

export const metadata: Metadata = {
  title: 'Partner Portal Login',
  description: 'Secure login for the FinVibe Capital partner portal.',
  robots: { index: false, follow: false },
}

export default function PartnerPortalPage() {
  return <PartnerPortalLogin />
}
