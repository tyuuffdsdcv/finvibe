import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/cookie-policy',
  title: { absolute: 'Cookie Policy | FinVibe Capital' },
  description:
    'Learn how FinVibe Capital uses cookies and similar technologies to secure its services, remember preferences, measure performance, and improve user experience.',
})

const sections = [
  { id: 'what-are-cookies', label: '1. What Are Cookies?' },
  { id: 'cookies-we-use', label: '2. Cookies We Use' },
  { id: 'third-party', label: '3. Third-Party Cookies and Technologies' },
  { id: 'managing', label: '4. Managing Your Preferences' },
  { id: 'contact', label: '5. Contact' },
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

export default function CookiePolicyPage() {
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
                Cookie Policy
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
            <nav aria-label="Cookie Policy sections" className="mt-5 border-l border-black/[0.08]">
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
                Cookies are small text files stored on your device when you visit a website. FinVibes Capital uses
                cookies and similar technologies, such as pixels and tags, on www.finvibescapital.com and our client
                portal to keep our services secure, remember your preferences, measure website performance, and
                improve your experience.
              </p>
            </div>

            <Section id="what-are-cookies" number="1" title="What Are Cookies?">
              <p>
                Cookies are small text files stored on your device when you visit a website. They allow a website to
                recognise your device and support functions such as secure sessions, preferences, analytics, and other
                site features.
              </p>
              <p className="mt-4">
                FinVibes Capital also uses similar technologies, including pixels and tags, for the purposes described
                in this Cookie Policy.
              </p>
            </Section>

            <Section id="cookies-we-use" number="2" title="Cookies We Use">
              <div className="space-y-5">
                <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-5 md:p-6">
                  <h3 className="font-heading text-lg uppercase tracking-tight text-navy">Strictly Necessary Cookies</h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/65">
                    Strictly necessary cookies are required for the website to work, including secure login, session
                    management, fraud prevention, and saving your cookie choices. They cannot be switched off.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-5 md:p-6">
                  <h3 className="font-heading text-lg uppercase tracking-tight text-navy">Functional Cookies</h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/65">
                    Functional cookies remember settings such as language and region and support features like live
                    chat.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-5 md:p-6">
                  <h3 className="font-heading text-lg uppercase tracking-tight text-navy">Analytics Cookies</h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/65">
                    Analytics cookies help us understand how visitors use our website in aggregated form.
                  </p>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-black/[0.02] p-5 md:p-6">
                  <h3 className="font-heading text-lg uppercase tracking-tight text-navy">Marketing Cookies</h3>
                  <p className="mt-2 text-[15px] leading-7 text-black/65">
                    Marketing cookies help us show relevant ads and measure our campaigns.
                  </p>
                </div>
              </div>
            </Section>

            <Section id="third-party" number="3" title="Third-Party Cookies and Technologies">
              <p>
                Some cookies are set by third parties, which may include Google Analytics and Google Ads, Meta Pixel,
                tawk.to live chat, and TradingView market widgets [confirm full list].
              </p>
              <p className="mt-4">
                These providers handle data under their own privacy and cookie policies.
              </p>
              <p className="mt-4">
                Session cookies are deleted when you close your browser, while persistent cookies remain for a set
                period or until you delete them.
              </p>
            </Section>

            <Section id="managing" number="4" title="Managing Your Preferences">
              <p>
                You can accept or reject non-essential cookies through our cookie banner on your first visit, and
                change your choices at any time through [Cookie Settings link] or your browser settings.
              </p>
              <p className="mt-4">
                Blocking some cookies may affect how the website works.
              </p>
              <p className="mt-4">
                We may update this policy from time to time, and the latest version will always be on this page.
              </p>
            </Section>

            <Section id="contact" number="5" title="Contact">
              <p>
                For questions about this Cookie Policy, email{' '}
                <a
                  href="mailto:info@finvibescapital.com"
                  className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy"
                >
                  info@finvibescapital.com
                </a>{' '}
                with the subject &quot;Cookie Policy Enquiry,&quot; or read our Privacy Policy.
              </p>

              <div className="mt-8 rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-7">
                <dl className="space-y-4 text-sm leading-6">
                  <div>
                    <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Company</dt>
                    <dd className="mt-1 text-black/70">Fin Vibes Capital Limited</dd>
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
                </dl>

                <div className="mt-6 border-t border-black/[0.08] pt-5">
                  <p className="text-sm leading-6 text-black/65">
                    For privacy-related matters, you can also review the{' '}
                    <Link href="/privacy-policy" className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy">
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </Section>

            <section className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.08] p-6 md:p-7">
              <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-navy">Source Notice</p>
              <p className="mt-3 text-sm leading-6 text-black/65">
                This page reproduces the Cookie Policy content supplied by Fin Vibes Capital Limited. The source
                document contains the placeholders [Date], [Cookie Settings link], and [confirm full list], which have
                been retained.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </>
  )
}
