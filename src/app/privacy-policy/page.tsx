import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { buildPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = buildPageMetadata({
  path: '/privacy-policy',
  title: { absolute: 'Privacy Policy | FinVibe Capital' },
  description: 'Learn how Fin Vibes Capital Limited collects, uses, stores, discloses, and protects personal information.',
})

const sections = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'information-we-collect', label: '2. Information We Collect' },
  { id: 'how-we-use', label: '3. How We Use Your Information' },
  { id: 'legal-basis', label: '4. Legal Basis for Processing' },
  { id: 'cookies', label: '5. Cookies and Similar Technologies' },
  { id: 'sharing', label: '6. How We Share Your Information' },
  { id: 'international-transfers', label: '7. International Data Transfers' },
  { id: 'retention', label: '8. Data Retention' },
  { id: 'security', label: '9. Data Security' },
  { id: 'privacy-rights', label: '10. Your Privacy Rights' },
  { id: 'third-party', label: '11. Third-Party Websites and Services' },
  { id: 'childrens-privacy', label: "12. Children's Privacy" },
  { id: 'marketing', label: '13. Marketing Communications' },
  { id: 'changes', label: '14. Changes to This Privacy Policy' },
  { id: 'contact', label: '15. Contact Us' },
]

const bulletSections = {
  identification: [
    'Full name and date of birth.',
    'Email address and telephone number.',
    'Residential address and country of residence.',
    'Nationality and other identification details where required.',
    'Identity verification documents, where applicable.',
  ],
  account: [
    'Trading account details and account preferences.',
    'Account verification and onboarding information.',
    'Deposit and withdrawal records.',
    'Transaction histories and payment status.',
    'Relevant payment information provided through our payment service providers.',
    'Information required to meet applicable anti-money laundering (AML), know-your-customer (KYC), fraud prevention, and compliance obligations.',
  ],
  technical: [
    'Internet Protocol (IP) address.',
    'Browser type and version.',
    'Device type and operating system.',
    'Website pages visited and interactions.',
    'Referring website or source.',
    'Access dates, times, and diagnostic logs.',
    'Cookie identifiers and similar tracking information, where enabled.',
  ],
  use: [
    'Account management: To register, maintain, and administer your account.',
    'Identity verification: To verify your identity and assess eligibility for our services.',
    'Trading services: To facilitate access to supported trading platforms and related services.',
    'Customer support: To respond to enquiries, complaints, and service requests.',
    'Payments and transactions: To process or administer deposits, withdrawals, and related transaction records through applicable providers.',
    'Security and fraud prevention: To identify suspicious activity, prevent unauthorized access, and protect our systems.',
    'Legal and regulatory compliance: To comply with applicable laws, lawful requests, recordkeeping requirements, and relevant financial crime prevention obligations.',
    'Website improvement: To analyse website performance, identify technical issues, and improve the user experience.',
    'Service communications: To send account notifications, security alerts, policy updates, and other relevant service information.',
    'Marketing: To provide information about our services, offers, or updates where permitted by law and, where required, with your consent.',
  ],
  recipients: [
    'Website hosting and infrastructure providers.',
    'Trading platform and technology providers.',
    'Payment processing providers.',
    'Identity verification and fraud prevention services.',
    'Customer support and communication providers.',
    'Website analytics and security providers.',
  ],
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 space-y-3 pl-5 text-[15px] leading-7 text-black/65 marker:text-black/35 list-disc">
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white text-navy">
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-grid opacity-20" aria-hidden="true" />
        <div className="absolute right-[-10%] top-[-35%] h-[420px] w-[420px] rounded-full bg-lime/10 blur-[100px]" aria-hidden="true" />
        <div className="absolute left-[-12%] bottom-[-45%] h-[360px] w-[360px] rounded-full bg-lime/5 blur-[90px]" aria-hidden="true" />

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
              Privacy Policy
            </h1>
            <div className="mt-8 h-px w-20 bg-lime" />
            <p className="mt-6 font-body text-sm uppercase tracking-[0.16em] text-white/45">
              Fin Vibes Capital Limited
            </p>
            <p className="mt-2 font-body text-sm text-white/55">Last Updated: October 9, 2026</p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-6 py-12 md:px-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16 lg:px-24 lg:py-16">
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-black/35">Contents</p>
          <nav aria-label="Privacy Policy sections" className="mt-5 border-l border-black/[0.08]">
            <div className="space-y-1">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block border-l-2 border-transparent px-4 py-1.5 font-body text-sm text-black/45 transition-colors hover:border-lime hover:text-navy"
                >
                  {section.label}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        <article className="max-w-4xl">
          <Section id="introduction" number="01" title="Introduction">
            <p>
              Fin Vibes Capital Limited (“FinVibe Capital,” “FinVibe,” “we,” “our,” or “us”) respects your privacy and
              is committed to protecting the personal information you share with us.
            </p>
            <p className="mt-4">
              This Privacy Policy explains how we collect, use, store, disclose, and protect your personal information
              when you visit www.finvibescapital.com, create a trading account, access our online trading services,
              or communicate with us.
            </p>
            <p className="mt-4">
              Our services may include access to financial markets such as foreign exchange (Forex), precious and
              industrial metals, commodities, global indices, shares, and related trading tools.
            </p>
            <p className="mt-4">
              By using our website or services, you acknowledge that you have read this Privacy Policy. Where
              applicable law requires consent for specific processing activities, we will obtain that consent
              separately.
            </p>
          </Section>

          <Section id="information-we-collect" number="02" title="Information We Collect">
            <p>We may collect the following categories of information, depending on how you interact with our website and services.</p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">2.1 Personal Identification Information</h3>
            <p className="mt-3">When you register for an account, submit a form, or contact our team, we may collect:</p>
            <BulletList items={bulletSections.identification} />

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">2.2 Account and Financial Information</h3>
            <p className="mt-3">To facilitate account administration, verification, and trading-related services, we may collect:</p>
            <BulletList items={bulletSections.account} />
            <p className="mt-4">
              We do not intend to collect or store complete payment card details or banking credentials where these
              are handled directly by a third-party payment provider.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">2.3 Technical and Usage Information</h3>
            <p className="mt-3">When you visit our website, certain information may be collected automatically, including:</p>
            <BulletList items={bulletSections.technical} />
            <p className="mt-4">
              This information helps us maintain website functionality, understand usage patterns, and improve our services.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">2.4 Communications and Support Information</h3>
            <p className="mt-3">
              If you contact us by email, telephone, website form, or another supported communication channel, we may
              retain your contact details, message content, and relevant correspondence to respond to your request and
              maintain appropriate business records.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">2.5 Trading Platform Information</h3>
            <p className="mt-3">
              When you access a third-party trading platform, such as MetaTrader 5, certain account, technical, or
              usage information may be processed by the platform provider and other relevant service providers. The
              information collected depends on the platform configuration, the services you use, and the applicable
              agreements and privacy policies.
            </p>
          </Section>

          <Section id="how-we-use" number="03" title="How We Use Your Information">
            <p>We may use your information for the following purposes:</p>
            <BulletList items={bulletSections.use} />
            <p className="mt-4">
              We will process personal information only for legitimate and appropriate purposes consistent with applicable law.
            </p>
          </Section>

          <Section id="legal-basis" number="04" title="Legal Basis for Processing">
            <p>Where applicable data protection law requires a legal basis, we may process your personal information on one or more of the following grounds:</p>
            <BulletList
              items={[
                'Contractual necessity: Where processing is necessary to provide requested services or take steps before entering into a contract.',
                'Legal obligations: Where processing is required to comply with applicable laws.',
                'Legitimate interests: Where processing is reasonably necessary for purposes such as website security, service improvement, fraud prevention, and business administration, provided your rights are appropriately protected.',
                'Consent: Where you have provided consent for a specific purpose, such as certain marketing communications or non-essential cookies.',
              ]}
            />
            <p className="mt-4">
              You may withdraw consent where processing relies on consent. Withdrawal does not affect the lawfulness of processing carried out before withdrawal.
            </p>
          </Section>

          <Section id="cookies" number="05" title="Cookies and Similar Technologies">
            <p>Our website may use cookies, pixels, and similar technologies to support functionality and understand how visitors interact with our services.</p>
            <p className="mt-4">These technologies may be used to:</p>
            <BulletList
              items={[
                'Enable essential website functions.',
                'Remember user preferences.',
                'Measure website traffic and performance.',
                'Understand visitor interactions.',
                'Support marketing and advertising activities, where enabled and permitted.',
              ]}
            />
            <p className="mt-4">
              You can manage cookies through your browser settings and, where available, our website&apos;s cookie preference controls.
              Disabling certain cookies may affect website functionality.
            </p>
            <p className="mt-4">
              Where required by law, we will obtain consent before placing non-essential cookies or using similar tracking technologies.
            </p>
          </Section>

          <Section id="sharing" number="06" title="How We Share Your Information">
            <p>
              We do not sell your personal information as part of our ordinary business practices. We may share it with the following
              categories of recipients where necessary and legally permitted.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">6.1 Service Providers</h3>
            <p className="mt-3">We may share relevant information with trusted third parties that support our operations, including:</p>
            <BulletList items={bulletSections.recipients} />
            <p className="mt-4">
              These providers may process information on our behalf or independently under their own applicable terms and privacy policies.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">6.2 Legal and Regulatory Authorities</h3>
            <p className="mt-3">
              We may disclose information to courts, regulators, law enforcement agencies, government authorities, or other relevant parties
              when required by law, legal process, or a valid regulatory request.
            </p>
            <p className="mt-4">
              We may also disclose information when reasonably necessary to protect our legal rights, investigate suspected fraud, or protect
              the security of our users and services.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">6.3 Business Transfers</h3>
            <p className="mt-3">
              If our business undergoes a merger, restructuring, acquisition, or transfer of assets, personal information may be transferred
              as part of that transaction, subject to applicable legal requirements and appropriate safeguards.
            </p>

            <h3 className="mt-8 font-heading text-lg uppercase tracking-tight text-navy">6.4 With Your Direction or Consent</h3>
            <p className="mt-3">
              We may share information with other parties where you request or authorize the disclosure, or where another lawful basis permits it.
            </p>
          </Section>

          <Section id="international-transfers" number="07" title="International Data Transfers">
            <p>
              Because our services may involve third-party technology providers and international operations, your personal information may be
              processed or stored in countries other than the country in which you reside.
            </p>
            <p className="mt-4">
              Where applicable law requires safeguards for international transfers, we will take appropriate steps, which may include contractual
              protections, recognized transfer mechanisms, or other legally accepted safeguards.
            </p>
          </Section>

          <Section id="retention" number="08" title="Data Retention">
            <p>
              We retain personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including
              account administration, service delivery, security, dispute resolution, and legal or regulatory compliance.
            </p>
            <p className="mt-4">
              Retention periods depend on the type of information, the nature of our relationship with you, applicable legal obligations, and the
              need to establish or defend legal claims.
            </p>
            <p className="mt-4">
              When information is no longer required, we will take reasonable steps to delete it, anonymize it, or securely dispose of it, subject
              to applicable law.
            </p>
          </Section>

          <Section id="security" number="09" title="Data Security">
            <p>
              We use reasonable technical, organizational, and administrative measures designed to protect personal information against unauthorized
              access, alteration, disclosure, loss, or misuse.
            </p>
            <p className="mt-4">
              Depending on the circumstances, these measures may include access controls, security monitoring, encryption where appropriate, and
              restricted access to personal information.
            </p>
            <p className="mt-4">
              However, no website, online platform, or electronic transmission can be guaranteed to be completely secure. You are responsible for
              keeping your account credentials confidential and notifying us promptly if you suspect unauthorized access to your account.
            </p>
          </Section>

          <Section id="privacy-rights" number="10" title="Your Privacy Rights">
            <p>Depending on your country of residence and applicable law, you may have the right to:</p>
            <BulletList
              items={[
                'Request access to personal information we hold about you.',
                'Request correction of inaccurate or incomplete information.',
                'Request deletion of personal information where legally permitted.',
                'Request restriction of certain processing activities.',
                'Object to processing carried out on certain legal grounds.',
                'Request a copy of certain information in a portable format.',
                'Withdraw consent where processing is based on consent.',
                'Opt out of direct marketing communications.',
                'Lodge a complaint with a competent data protection authority, where applicable.',
              ]}
            />
            <p className="mt-4">
              These rights are subject to applicable legal conditions and exceptions. For example, we may need to retain certain information to satisfy
              legal obligations or resolve disputes.
            </p>
            <p className="mt-4">
              To exercise a relevant right, please contact us using the details provided in the Contact Us section below.
            </p>
          </Section>

          <Section id="third-party" number="11" title="Third-Party Websites and Services">
            <p>
              Our website may contain links to third-party websites, trading platforms, market information providers, payment services, or other
              external resources.
            </p>
            <p className="mt-4">
              These third parties may collect and process your information according to their own privacy policies and terms.
            </p>
            <p className="mt-4">
              We do not control the privacy practices of independent third-party websites and encourage you to review their policies before sharing
              personal information with them.
            </p>
            <p className="mt-4">
              Your use of MetaTrader 5 and other external platforms may also be subject to separate agreements and privacy notices.
            </p>
          </Section>

          <Section id="childrens-privacy" number="12" title="Children's Privacy">
            <p>
              Our website and trading services are not intended for children or individuals who are not legally eligible to use the relevant
              financial services.
            </p>
            <p className="mt-4">
              We do not knowingly collect personal information from children in violation of applicable law. If we become aware that personal
              information has been collected unlawfully from a child, we will take appropriate steps to address the matter in accordance with
              applicable legal requirements.
            </p>
          </Section>

          <Section id="marketing" number="13" title="Marketing Communications">
            <p>
              We may send you service-related communications necessary for account administration, security, transactions, or policy updates.
            </p>
            <p className="mt-4">
              Where permitted by law, we may also send promotional emails or other marketing communications about our services.
            </p>
            <p className="mt-4">
              You may opt out of promotional communications by using the unsubscribe option in the relevant message or by contacting us. Opting out
              of marketing will not prevent us from sending essential service-related communications.
            </p>
          </Section>

          <Section id="changes" number="14" title="Changes to This Privacy Policy">
            <p>
              We may update this Privacy Policy periodically to reflect changes in our services, business practices, technology, or legal requirements.
            </p>
            <p className="mt-4">
              When we make changes, we will update the “Last Updated” date at the beginning of this page. Where required by law, we will provide
              additional notice or obtain consent for material changes.
            </p>
            <p className="mt-4">
              We encourage you to review this page periodically to remain informed about how your information is handled.
            </p>
          </Section>

          <Section id="contact" number="15" title="Contact Us">
            <p>
              If you have questions about this Privacy Policy, our data handling practices, or your privacy rights, please contact us using the
              details below.
            </p>

            <div className="mt-8 rounded-2xl border border-black/[0.08] bg-black/[0.02] p-6 md:p-7">
              <dl className="space-y-4 text-sm leading-6">
                <div>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Company</dt>
                  <dd className="mt-1 text-black/70">Fin Vibes Capital Limited</dd>
                </div>
                <div>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Website</dt>
                  <dd className="mt-1">
                    <a href="https://www.finvibescapital.com" className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy">
                      www.finvibescapital.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Email</dt>
                  <dd className="mt-1">
                    <a href="mailto:info@finvibescapital.com" className="text-navy underline decoration-black/15 underline-offset-4 hover:decoration-navy">
                      info@finvibescapital.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Telephone</dt>
                  <dd className="mt-1 text-black/70">+1 (758) 731-0235</dd>
                </div>
                <div>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.2em] text-black/35">Address</dt>
                  <dd className="mt-1 text-black/70">Ground Floor, Rodney Court Building, Rodney Bay, Gros Islet, Saint Lucia</dd>
                </div>
              </dl>

              <div className="mt-6 border-t border-black/[0.08] pt-5">
                <p className="text-sm leading-6 text-black/65">
                  Please include <span className="font-medium text-navy">“Privacy Policy Enquiry”</span> in the subject line of your email so that your request can be directed appropriately.
                </p>
              </div>
            </div>
          </Section>

          <section className="mt-8 rounded-2xl border border-lime/30 bg-lime/[0.08] p-6 md:p-7">
            <p className="font-heading text-[11px] uppercase tracking-[0.25em] text-navy">Important Notice</p>
            <p className="mt-3 text-sm leading-6 text-black/65">
              This Privacy Policy is intended as a general website privacy statement and does not constitute legal advice. It should be reviewed by qualified legal counsel to ensure that it accurately reflects Fin Vibes Capital Limited&apos;s actual data collection practices, contractual arrangements, operating jurisdictions, and applicable legal and financial services laws.
            </p>
          </section>
        </article>
      </div>
      </main>
      <Footer />
    </>
  )
}
