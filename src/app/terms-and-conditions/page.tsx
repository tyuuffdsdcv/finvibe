import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/terms-and-conditions',
  title: { absolute: 'Terms & Conditions | FinVibe Capital' },
  description:
    'Read the Terms & Conditions governing the use of FinVibe Capital’s website, client portal, trading services, accounts, deposits, withdrawals, and related services.',
})

const sections = [
  { id: 'eligibility', label: '1. Eligibility and Account Opening' },
  { id: 'services', label: '2. Our Services and Trading Conditions' },
  { id: 'deposits', label: '3. Deposits, Withdrawals and Promotions' },
  { id: 'prohibited', label: '4. Prohibited Activities' },
  { id: 'liability', label: '5. Liability and General Terms' },
  { id: 'complaints', label: '6. Complaints and Contact' },
]

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 list-disc space-y-3 pl-5 text-[15px] leading-7 text-black/65 marker:text-black/35">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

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

export default function TermsAndConditionsPage() {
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
                Terms &amp; Conditions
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
            <nav aria-label="Terms & Conditions sections" className="mt-5 border-l border-black/[0.08]">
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
            <div className="border-b border-black/[0.08] pb-12 md:pb-14">
              <p className="max-w-3xl text-[15px] leading-7 text-black/65">
                These Terms &amp; Conditions (&quot;Terms&quot;) govern your use of www.finvibescapital.com, the FinVibes client portal, and all trading services provided by Fin Vibes Capital Limited (&quot;FinVibes Capital,&quot; &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), a company registered in Saint Lucia under registration number [Company Registration No.], with its registered office at Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia.
              </p>
              <p className="mt-4 max-w-3xl text-[15px] leading-7 text-black/65">
                By opening an account or using our services, you agree to these Terms, our Privacy Policy, Risk Disclosure, and Cookie Policy. If you do not agree, please do not use our website or services.
              </p>
            </div>

            <Section id="eligibility" number="1" title="Eligibility and Account Opening">
              <p>
                You must be at least 18 years old, or the age of legal majority in your country, have full legal capacity, and provide accurate and current information. Our services are not offered to residents of the United States, Canada, North Korea, Iran, or any sanctioned jurisdiction, or where such services would breach local law [full list to be confirmed]. It is your responsibility to ensure that trading is legal where you live.
              </p>
              <p className="mt-4">
                All clients must complete KYC and AML verification, including proof of identity, address, and, where required, source of funds, before trading or withdrawing. We may request further documents at any time, and may restrict, refuse, or close accounts at our discretion.
              </p>
              <p className="mt-4">
                Only one account per person is permitted unless we approve otherwise. You are responsible for keeping your login details confidential and for all activity on your account.
              </p>
            </Section>

            <Section id="services" number="2" title="Our Services and Trading Conditions">
              <p>
                FinVibes Capital offers online trading in Contracts for Difference (CFDs) on Forex, metals, commodities, indices, and shares through MetaTrader 5 on desktop, web, and mobile. We provide execution-only services and do not give investment, financial, legal, or tax advice. Any market content we publish is general information only.
              </p>

              <p className="mt-4">
                Account types include Standard, Advance VIP, RAW, Standard Islamic, Platinum, and Bullion. Minimum deposits, spreads, commissions, swaps, and leverage for each account are shown on our website and may change.
              </p>

              <p className="mt-4">
                Islamic accounts are swap-free for the period stated on our website, after which fees may apply, and swap-free status may be removed if misused.
              </p>

              <p className="mt-4">
                Leverage of up to 1:500 may be available depending on account type, instrument, and market conditions. You must keep enough margin to support open positions. If your margin falls to the stop-out level, positions may be closed automatically without notice.
              </p>

              <p className="mt-4">
                We may change leverage, margin requirements, or spreads at any time, particularly during volatile markets, weekends, holidays, or major news.
              </p>

              <p className="mt-4">
                Orders are executed at the best available price. In fast or illiquid markets, orders may be filled at a different price (slippage), and prices may gap. We may cancel or correct trades executed at clearly erroneous prices caused by system or price feed errors.
              </p>

              <p className="mt-4">
                We are not responsible for losses caused by internet failure, device problems, platform outages, or events outside our control.
              </p>
            </Section>

            <Section id="deposits" number="3" title="Deposits, Withdrawals and Promotions">
              <p>
                Deposits must come from a payment method in your own name; third-party payments are not accepted. Withdrawals are processed only for verified accounts and are generally returned to the original payment method, up to the amount deposited.
              </p>

              <p className="mt-4">
                Processing times depend on the payment provider, and we are not responsible for bank or provider charges or delays.
              </p>

              <p className="mt-4">
                We may delay or refuse a withdrawal where we suspect fraud, money laundering, or a breach of these Terms.
              </p>

              <p className="mt-4">
                Any bonus or promotion is subject to its own terms and may be withdrawn, and bonus funds and related profits may be cancelled if abuse is identified.
              </p>
            </Section>

            <Section id="prohibited" number="4" title="Prohibited Activities">
              <p>You must not use our services for:</p>
              <BulletList
                items={[
                  'Money laundering or any unlawful purpose.',
                  'Exploiting price latency or pricing errors.',
                  'Using hedging across accounts or brokers to abuse bonuses or swap-free conditions.',
                  'Using tools designed to manipulate our systems.',
                  'Providing false information.',
                ]}
              />
              <p className="mt-4">
                If we identify such activity, we may cancel trades, reverse profits, close your account, and report the matter to the relevant authorities.
              </p>
            </Section>

            <Section id="liability" number="5" title="Liability and General Terms">
              <p>
                To the fullest extent permitted by law, FinVibes Capital is not liable for indirect or consequential losses, including lost profits, arising from your use of our services, market movements, your trading decisions, third-party platforms, payment providers, or events beyond our control.
              </p>

              <p className="mt-4">
                You agree to indemnify us against claims or losses arising from your breach of these Terms or misuse of our services.
              </p>

              <p className="mt-4">
                Introducing Brokers and partners are independent of FinVibes Capital and cannot act or make representations on our behalf.
              </p>

              <p className="mt-4">
                All website content and trademarks belong to or are licensed to Fin Vibes Capital Limited and may not be copied without permission.
              </p>

              <p className="mt-4">
                MetaTrader 5 is a product of MetaQuotes Ltd. We may communicate with you electronically, and calls and chats may be recorded for quality and compliance.
              </p>

              <p className="mt-4">
                You may close your account at any time if there are no open positions or outstanding obligations. We may suspend or close your account where we believe these Terms have been breached or where required by law.
              </p>

              <p className="mt-4">
                We may update these Terms at any time, and continued use of our services means you accept the updated version.
              </p>

              <p className="mt-4">
                These Terms are governed by the laws of Saint Lucia, and disputes are subject to the exclusive jurisdiction of the Saint Lucia courts.
              </p>
            </Section>

            <Section id="complaints" number="6" title="Complaints and Contact">
              <p>
                To raise a complaint, email{' '}
                <a
                  href="mailto:info@finvibescapital.com"
                  className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy"
                >
                  info@finvibescapital.com
                </a>{' '}
                with the subject &quot;Complaint,&quot; your account number, and details of the issue.
              </p>

              <p className="mt-4">
                We will acknowledge it within [5] business days and aim to respond fully within [30] business days.
              </p>

              <div className="mt-8 rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-7">
                <dl className="space-y-4 text-sm leading-6">
                  <div>
                    <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Company</dt>
                    <dd className="mt-1 text-black/70">Fin Vibes Capital Limited</dd>
                  </div>

                  <div>
                    <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Address</dt>
                    <dd className="mt-1 text-black/70">
                      Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia
                    </dd>
                  </div>

                  <div>
                    <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Email</dt>
                    <dd className="mt-1">
                      <a
                        href="mailto:info@finvibescapital.com"
                        className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy"
                      >
                        info@finvibescapital.com
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Telephone</dt>
                    <dd className="mt-1 text-black/70">+1 (758) 731-0235</dd>
                  </div>
                </dl>
              </div>
            </Section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
