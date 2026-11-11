import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/regulation',
  title: { absolute: 'Regulation | FinVibe Capital' },
  description:
    'Learn about FinVibe Capital Limited, its corporate registration, regulatory status, client protection, compliance measures, and trading risk information.',
})

const sections = [
  { id: 'company-status', label: '1. Company and Regulatory Status' },
  { id: 'client-protection', label: '2. Client Protection and Compliance' },
  { id: 'risk-warning', label: '3. Risk Warning' },
  { id: 'contact', label: '4. Contact' },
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

export default function RegulationPage() {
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
                Regulation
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
            <nav aria-label="Regulation sections" className="mt-5 border-l border-black/[0.08]">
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
            <Section id="company-status" number="1" title="Company and Regulatory Status">
              <p>
                FinVibes Capital is a trading name of Fin Vibes Capital Limited, a company registered in Saint Lucia
                under registration number [Company Registration No.], with its registered office at Ground Floor,
                Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia.
              </p>

              <div className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.08] p-6 md:p-7">
                <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-navy">Option A — If Licensed</p>
                <p className="mt-3 text-sm leading-6 text-black/65">
                  Fin Vibes Capital Limited is authorised and regulated by [Regulator Name] under licence number
                  [Licence No.]. You can verify our licence on the regulator&apos;s official register at [Register URL].
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-7">
                <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-navy">Option B — If Not Licensed</p>
                <p className="mt-3 text-sm leading-6 text-black/65">
                  Fin Vibes Capital Limited is registered as an International Business Company in Saint Lucia and is
                  not authorised or regulated by a financial services regulator. Clients do not benefit from investor
                  compensation schemes or regulatory protections that may apply to clients of regulated firms.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-red-600/15 bg-red-600/[0.035] p-5">
                <p className="font-heading text-[11px] uppercase tracking-[0.22em] text-red-700">Before Publishing</p>
                <p className="mt-2 text-sm leading-6 text-black/65">
                  The supplied Regulation document contains two alternative regulatory-status statements. The applicable
                  option must be confirmed and the non-applicable option removed before this public page is treated as
                  the final regulatory statement.
                </p>
              </div>
            </Section>

            <Section id="client-protection" number="2" title="Client Protection and Compliance">
              <p>
                Client funds are held in accounts separate from company operating funds, and retail clients benefit from
                negative balance protection, so you cannot lose more than your account balance [confirm both before
                publishing].
              </p>
              <p className="mt-4">
                We are committed to preventing money laundering, terrorist financing, and fraud. All clients must
                complete identity and address verification before trading or withdrawing, transactions are monitored,
                and suspicious activity may be reported to the relevant authorities.
              </p>
              <p className="mt-4">
                Our services are not offered to residents of the United States, Canada, North Korea, Iran, or any
                sanctioned jurisdiction, or where they would breach local law [full list to be confirmed].
              </p>
              <p className="mt-4">
                Trading is provided through MetaTrader 5, developed by MetaQuotes Ltd., which is a technology provider
                only and is not involved in client trading or fund management.
              </p>
            </Section>

            <Section id="risk-warning" number="3" title="Risk Warning">
              <div className="rounded-2xl border border-red-600/15 bg-red-600/[0.035] p-6 md:p-7">
                <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-red-700">Risk Warning</p>
                <p className="mt-3 text-[15px] leading-7 text-black/70">
                  CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. A
                  high percentage of retail investor accounts lose money when trading CFDs. You should consider
                  whether you understand how CFDs work and whether you can afford to take the high risk of losing your
                  money.
                </p>
              </div>
            </Section>

            <Section id="contact" number="4" title="Contact">
              <p>
                For questions about FinVibes Capital&apos;s corporate or regulatory information, please contact us using
                the details below.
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
