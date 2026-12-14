import t from '@/data/text.json'
import Link from 'next/link'

const faq = t.platform.faq

/**
 * MetaTrader 5 FAQ.
 *
 * Questions come verbatim from the FinVibe Capital keyword map (Row 7:
 * Platform → MetaTrader 5). Rendered as a Server Component so the answers ship
 * in the initial HTML with no hydration cost — this is what search engines and
 * AI retrieval systems read.
 *
 * Styling reuses the existing platform section patterns (eyebrow rule, word-split
 * heading, card grid) so the page's design language is unchanged.
 */
export default function PlatformFAQ() {
  return (
    <section
      id="faq"
      className="cv-auto relative bg-navy overflow-hidden"
      style={{ '--cv-h': '1205px', '--cv-h-sm': '1385px' } as React.CSSProperties}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-24 md:pb-32">

        {/* Header */}
        <div className="mb-16 md:mb-20">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-6 h-px bg-lime" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
              {faq.eyebrow}
            </p>
          </div>

          <h2>
            {faq.heading.map((line) => (
              <div key={line}>
                {line.split(' ').map((w) => (
                  <span
                    key={w}
                    className="inline-block mr-[0.25em] font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white"
                  >
                    {w}
                  </span>
                ))}
              </div>
            ))}
          </h2>
        </div>

        {/* Questions */}
        <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
          {faq.items.map((item) => (
            <div key={item.q} className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-4 lg:gap-12">
              <h3 className="font-heading text-[clamp(1.15rem,2vw,1.6rem)] uppercase tracking-tight leading-tight text-white">
                {item.q}
              </h3>
              <p className="font-body text-sm md:text-base leading-relaxed text-white/60">
                {item.a}
              </p>
            </div>
          ))}
        </div>

        {/* Contextual internal links */}
        <p className="font-body text-sm leading-relaxed text-white/50 mt-10">
          Read more about{' '}
          <Link href="/mission" className="text-lime hover:text-white transition-colors duration-300">
            who we are and how we operate
          </Link>
          , or{' '}
          <Link href="/contact" className="text-lime hover:text-white transition-colors duration-300">
            contact our team
          </Link>{' '}
          if you have a question that is not answered here.
        </p>

      </div>
    </section>
  )
}
