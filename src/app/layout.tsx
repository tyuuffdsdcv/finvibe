import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import JsonLd from '@/components/JsonLd'
import { organizationSchema, webSiteSchema } from '@/lib/structured-data'
import { SPLASH_SESSION_SCRIPT } from '@/lib/splash-session'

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

  title: {
    default: 'FinVibe Capital',
    template: '%s | FinVibe Capital',
  },

  description:
    'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital. Experience ultra-fast execution, low spreads and powerful MT5 trading.',

  keywords: [
    'FinVibe Capital',
    'Forex Trading',
    'MT5 Broker',
    'CFD Trading',
    'Online Trading',
    'Forex Broker',
    'Gold Trading',
    'Indices Trading',
    'Commodities',
    'MetaTrader 5',
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Allow full-size image thumbnails and untruncated snippets in results,
      // which Google otherwise caps conservatively.
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'FinVibe Capital | Unlock Strategic Growth',
    description:
      'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.',
    url: 'https://finvibescapital.com',
    siteName: 'FinVibe Capital',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FinVibe Capital',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'FinVibe Capital',
    description:
      'Trade Forex, Metals, Commodities, Shares and Indices with FinVibe Capital.',
    images: ['/og-image.jpg'],
  },
  manifest: '/site.webmanifest',

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#08111f',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dm.variable}`}>
      <body suppressHydrationWarning>

        {/* Runs before hydration, so a reload inside a session that has already
            completed the splash never paints it — see `lib/splash-session.ts`. */}
        <Script id="finvibe-splash-session" strategy="beforeInteractive">
          {SPLASH_SESSION_SCRIPT}
        </Script>

        {/* Site-wide structured data (Organization + WebSite) */}
        <JsonLd data={[organizationSchema, webSiteSchema]} />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-YL0KLNGDM2"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-YL0KLNGDM2');
          `}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "xpi1s3nq7u");
          `}
        </Script>

        <SmoothScroll>
          {children}
        </SmoothScroll>

        {/* Tawk.to */}
        <Script id="tawk-chat-widget" strategy="afterInteractive">
          {`
            window.Tawk_API = window.Tawk_API || {};
            window.Tawk_LoadStart = new Date();

            (function () {
              var s1 = document.createElement("script");
              var s0 = document.getElementsByTagName("script")[0];

              s1.async = true;
              s1.src = "https://embed.tawk.to/6a5857604d0b791d47300486/1jtkhaka7";
              s1.charset = "UTF-8";
              s1.setAttribute("crossorigin", "*");

              if (s0 && s0.parentNode) {
                s0.parentNode.insertBefore(s1, s0);
              }
            })();
          `}
        </Script>

      </body>
    </html>
  )
}
