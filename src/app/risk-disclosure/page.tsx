import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/risk-disclosure',
  title: { absolute: 'Risk Disclosure | FinVibe Capital' },
  description:
    'Read the FinVibe Capital Risk Disclosure covering CFD, leverage, market, platform, counterparty, automated trading, and investor responsibility risks.',
})

const sections = [
  { id: 'trading-risks', label: '1. Trading Risks' },
  { id: 'platform-risks', label: '2. Platform, Counterparty and Automated Trading Risks' },
  { id: 'responsibility', label: '3. No Advice and Your Responsibility' },
]

function Section({
  id,
  number,
  title,
  children,
}: {
  id: string
  number: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-black/[0.08] py-12 last:border-b-0 md:py-14">
      <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/35">{number}</p>
      <h2 className="mt-2 font-heading text-2xl uppercase tracking-tight text-navy md:text-3xl">{title}</h2>
      <div className="mt-6 max-w-3xl text-[15px] leading-7 text-black/65">{children}</div>
    </section>
  )
}

export default function RiskDisclosurePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-navy">
        <section className="relative overflow-hidden bg-navy">
          <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
          <div
            className="absolute right-[-10%] top-[-35%] h-[420px] w-[420px] rounded-full bg-lime/10 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="absolute bottom-[-45%] left-[-12%] h-[360px] w-[360px] rounded-full bg-lime/5 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-[1440px] px-6 pb-16 pt-28 md:px-12 md:pb-20 lg:px-24">
            <div className="max-w-4xl">
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-heading text-[11px] uppercase tracking-[0.24em] text-white/45 transition-colors hover:text-lime"
              >
                <span aria-hidden="true">←</span> FinVibe Capital
              </Link>

              <p className="mt-12 font-heading text-[11px] uppercase tracking-[0.3em] text-lime/75">Legal</p>
              <h1 className="mt-3 max-w-4xl font-heading text-4xl uppercase leading-[0.92] tracking-tight text-white sm:text-5xl md:text-7xl">
                Risk Disclosure
              </h1>
              <div className="mt-8 h-px w-20 bg-lime" />
              <p className="mt-6 font-body text-sm uppercase tracking-[0.16em] text-white/45">
                Fin Vibes Capital Limited
              </p>
              <p className="mt-2 font-body text-sm text-white/55">Last Updated: [Date]</p>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-12 md:px-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:px-24 lg:py-16">
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/35">Contents</p>
            <nav aria-label="Risk Disclosure sections" className="mt-5 border-l border-black/[0.08]">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block border-l border-transparent px-4 py-2 font-body text-sm leading-5 text-black/45 transition-colors hover:border-lime hover:text-navy"
                >
                  {section.label}
                </a>
              ))}
            </nav>
          </aside>

          <article>
            <div className="rounded-2xl border border-red-600/15 bg-red-600/[0.035] p-6 md:p-7">
              <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-red-700">Important Risk Warning</p>
              <p className="mt-3 text-[15px] leading-7 text-black/70">
                CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. A high percentage of retail investor accounts lose money when trading CFDs. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money.
              </p>
            </div>

            <div className="mt-8 border-b border-black/[0.08] pb-12 md:pb-14">
              <p className="max-w-3xl text-[15px] leading-7 text-black/65">
                This Risk Disclosure explains the main risks of trading with FinVibes Capital. It does not cover every possible risk, so please read it carefully before opening an account and seek independent advice if you are unsure whether trading is right for you.
              </p>
            </div>

            <Section id="trading-risks" number="1" title="Trading Risks">
              <p>
                When you trade CFDs, you do not own the underlying currency, metal, commodity, index, or share; you trade on its price movement. CFDs are traded over the counter, with FinVibes Capital as your counterparty, not on a regulated exchange.
              </p>
              <p className="mt-4">
                Leverage of up to 1:500 lets you control a large position with a small deposit, which means small price movements can lead to large gains or large losses. If your account equity falls below the required margin, your positions may be closed automatically at a loss without notice.
              </p>
              <p className="mt-4">
                Markets can move quickly due to economic data, central bank decisions, geopolitical events, and sentiment. This can cause sudden losses, price gaps, and slippage, especially at market open, over weekends, or during major news.
              </p>
              <p className="mt-4">
                Stop-loss and limit orders may be filled at a worse price and do not guarantee protection. In low liquidity, spreads may widen and it may be difficult to open or close positions at your chosen price.
              </p>
              <p className="mt-4">
                Holding positions overnight may incur swap charges, and trading instruments priced in a different currency from your account exposes you to exchange rate movements.
              </p>
              <p className="mt-4">
                Share and index CFDs may be affected by dividends, earnings, corporate actions, and trading halts, while metals and commodities can be highly volatile due to supply, demand, and global events.
              </p>
            </Section>

            <Section id="platform-risks" number="2" title="Platform, Counterparty and Automated Trading Risks">
              <p>
                Online trading depends on internet connections, devices, and third-party platforms such as MetaTrader 5. Outages, delays, or cyber incidents may stop you from placing or closing trades.
              </p>
              <p className="mt-4">
                You are also exposed to the risk that FinVibes Capital, or any liquidity provider or payment institution we use, may be unable to meet its obligations.
              </p>
              <p className="mt-4">
                Expert Advisors, trading robots, and copy trading carry additional risks, including technical errors and poor strategy performance, and you remain fully responsible for any trades they place.
              </p>
            </Section>

            <Section id="responsibility" number="3" title="No Advice and Your Responsibility">
              <p>
                FinVibes Capital does not provide personal investment advice. Any market analysis, news, or educational content is general information only, and past performance is not a reliable indicator of future results.
              </p>
              <p className="mt-4">
                You are solely responsible for any taxes on your trading activity.
              </p>
              <p className="mt-4">
                By opening an account, you confirm that you have read and understood this Risk Disclosure and that you trade at your own risk.
              </p>
            </Section>

            <section className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.08] p-6 md:p-7">
              <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-navy">Source Notice</p>
              <p className="mt-3 text-sm leading-6 text-black/65">
                This page reproduces the Risk Disclosure content supplied by Fin Vibes Capital Limited. The supplied document contains the placeholder Last Updated: [Date], which has been retained.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
