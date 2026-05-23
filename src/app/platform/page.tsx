import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PlatformHero from '@/components/platform/PlatformHero'
import WhatIsMT5 from '@/components/platform/WhatIsMT5'
import CoreServices from '@/components/platform/CoreServices'
import MT5Ecosystem from '@/components/platform/MT5Ecosystem'
import WhyMT5 from '@/components/platform/WhyMT5'
import GetStarted from '@/components/platform/GetStarted'
import RealityCheck from '@/components/platform/RealityCheck'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'

export const metadata = {
  title: 'MT5 Platform — FinVibe Capital',
  description:
    'Experience the next generation of trading with MetaTrader 5. Multi-asset platform, advanced charting, and algorithmic trading all in one powerful terminal.',
}

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main>
        <PlatformHero />
        <WhatIsMT5 />
        <CoreServices />
        <MT5Ecosystem />
        <WhyMT5 />
        <GetStarted />
        <RealityCheck />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
