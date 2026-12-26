import type { Metadata, Viewport } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import JsonLd from '@/components/JsonLd'
import ChatwootLauncher from '@/components/ChatwootLauncher'
import DeferredGtm from '@/components/DeferredGtm'
import MotionProvider from '@/components/MotionProvider'
import { GTM_ID } from '@/lib/analytics'
import { organizationSchema, webSiteSchema, SITE_URL } from '@/lib/structured-data'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dm = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'FinVibe Capital', template: '%s | FinVibe Capital' },
  description: 'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  keywords: ['FinVibe Capital', 'Forex Trading', 'MT5 Broker', 'CFD Trading', 'Online Trading', 'Forex Broker', 'Gold Trading', 'Indices Trading', 'Commodities', 'MetaTrader 5'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  // No site-wide canonical or og:url here: a value set in the root layout is
  // inherited by every route that doesn't override it, which made /careers,
  // the IB portal screens and the 404 page declare the home page as their
  // canonical. Each route sets its own via buildPageMetadata (home included).
  openGraph: {
    title: 'FinVibe Capital | Unlock Strategic Growth',
    description: 'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.',
    siteName: 'FinVibe Capital', locale: 'en_US', type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'FinVibe Capital' }],
  },
  twitter: { card: 'summary_large_image', title: 'FinVibe Capital', description: 'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.', images: ['/og-image.jpg'] },
  manifest: '/site.webmanifest',
  icons: { icon: '/favicon.ico', apple: '/apple-touch-icon.png' },
}

export const viewport: Viewport = { themeColor: '#08111f' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${dm.variable}`}>
      <body suppressHydrationWarning>
        <JsonLd data={[organizationSchema, webSiteSchema]} />

        {/* Google Tag Manager: GA4, Google Ads, Meta Pixel and Clarity are
            configured as tags inside the container (see src/lib/analytics.ts).
            Loaded by <DeferredGtm /> once the page has finished loading
            (window load, then the next idle moment), so it stays off the
            critical rendering path. Events pushed
            with track() before then are queued in dataLayer and sent once GTM
            loads. */}
        <DeferredGtm />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <MotionProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </MotionProvider>

        <ChatwootLauncher />

        {/* Chatwoot live chat SDK is loaded by <ChatwootLauncher /> on first
            interaction or when the launcher is clicked. */}


      </body>
    </html>
  )
}
