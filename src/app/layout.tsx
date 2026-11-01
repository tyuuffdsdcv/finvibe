import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import JsonLd from '@/components/JsonLd'
import ChatwootLauncher from '@/components/ChatwootLauncher'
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

        <Script src="https://www.googletagmanager.com/gtag/js?id=G-YL0KLNGDM2" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-YL0KLNGDM2');
        `}</Script>

        <Script id="microsoft-clarity" strategy="afterInteractive">{`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r); t.async=1; t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "xpi1s3nq7u");
        `}</Script>

        <SmoothScroll>{children}</SmoothScroll>

        <ChatwootLauncher />

        {/* Chatwoot website live chat */}
        <Script id="chatwoot-chat-widget" strategy="afterInteractive">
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

        
        {/* Custom FinVibe START TRADING launcher for Chatwoot */}
        <Script id="finvibe-custom-chatwoot-launcher" strategy="afterInteractive">
          {`
            (function () {
              function mountLauncher() {
                if (document.getElementById('finvibe-chatwoot-launcher')) return;
                var button = document.createElement('button');
                button.id = 'finvibe-chatwoot-launcher';
                button.type = 'button';
                button.setAttribute('aria-label', 'Open live chat');
                button.innerHTML = '<span>START TRADING</span><span class="finvibe-chatwoot-arrow" aria-hidden="true">→</span>';
                button.addEventListener('click', function () {
                  if (window.$chatwoot && typeof window.$chatwoot.toggle === 'function') {
                    window.$chatwoot.toggle('open');
                  }
                });
                document.body.appendChild(button);
              }
              if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', mountLauncher, { once: true });
              } else {
                mountLauncher();
              }
            })();
          `}
        </Script>
      </body>
    </html>
  )
}
