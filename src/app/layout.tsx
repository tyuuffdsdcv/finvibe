import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import JsonLd from '@/components/JsonLd'
import ChatwootLauncher from '@/components/ChatwootLauncher'
import MotionProvider from '@/components/MotionProvider'
import { GTM_ID } from '@/lib/analytics'
import { organizationSchema, webSiteSchema } from '@/lib/structured-data'

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
})

const dm = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-dm',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://finvibescapital.com'),
  title: { default: 'FinVibe Capital', template: '%s | FinVibe Capital' },
  description: 'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',
  keywords: ['FinVibe Capital', 'Forex Trading', 'MT5 Broker', 'CFD Trading', 'Online Trading', 'Forex Broker', 'Gold Trading', 'Indices Trading', 'Commodities', 'MetaTrader 5'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  alternates: { canonical: '/' },
  openGraph: {
    title: 'FinVibe Capital | Unlock Strategic Growth',
    description: 'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.',
    url: 'https://finvibescapital.com', siteName: 'FinVibe Capital', locale: 'en_US', type: 'website',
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

        {/* Google Tag Manager: GA4, Meta Pixel and Clarity are configured as
            tags inside the container (see src/lib/analytics.ts). */}
        <Script id="gtm" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','${GTM_ID}');
        `}</Script>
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

        {/* Chatwoot website live chat (lazyOnload: loads after the page has
            finished loading). */}
        <Script id="chatwoot-chat-widget" strategy="lazyOnload">
          {`
            (function(d,t) {
              var BASE_URL = "https://chat.finvibescapital.com";

              window.chatwootSettings = {
                hideMessageBubble: true,
                position: "right",
                locale: "en",
                type: "expanded_bubble",
                launcherTitle: "Let's talk",
              };

              var g = d.createElement(t), s = d.getElementsByTagName(t)[0];
              g.src = BASE_URL + "/packs/js/sdk.js";
              g.async = true;
              s.parentNode.insertBefore(g, s);
              g.onload = function() {
                window.chatwootSDK.run({
                  websiteToken: 'fEqjqnDqSqemcCorCY3vkYBZ',
                  baseUrl: BASE_URL
                });
              };
            })(document, "script");
          `}
        </Script>


      </body>
    </html>
  )
}
