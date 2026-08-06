import t from '@/data/text.json'
import Link from 'next/link'

const faq = t.mission.faq

/**
 * About / Mission FAQ.
 *
 * Questions come verbatim from the FinVibe Capital keyword map (Row 15:
 * Company → About). Only questions answerable from verified project
 * information are rendered.
 *
 * TODO(compliance): Row 15 also lists two questions that are deliberately NOT
 * rendered here and deliberately NOT present in the FAQPage schema:
 *
 *   1. "Is FinVibe Capital legit/regulated?" — requires the regulator name,
 *      licence or registration number, and the regulated entity. None exist in
 *      this project.
 *   2. "Who owns FinVibe Capital?" — requires verified ownership, founder or
 *      director details. None exist in this project.
 *
 * The related supporting keywords ("is finvibe legit", "finvibe regulation")
 * are likewise absent from the page. Do not add answers, and do not use the
 * words "regulated", "licensed" or "legit", until verified compliance
 * information is supplied. A regulatory or ownership claim must never be
 * inferred — the schema must always mirror exactly what is rendered.
 *
 * Server Component: the answer ships in the initial HTML with no hydration cost.
 */
export default function MissionFAQ() {
  return (
    <section id="faq" className="relative bg-navy overflow-hidden">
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
                    className="inline-block mr-[0.25em] font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight uppercase text-white"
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
          Explore the{' '}
          <Link href="/platform" className="text-lime hover:text-white transition-colors duration-300">
            MetaTrader 5 trading platform
          </Link>
          , see the{' '}
          <Link href="/" className="text-lime hover:text-white transition-colors duration-300">
            markets we offer
          </Link>
          , or{' '}
          <Link href="/contact" className="text-lime hover:text-white transition-colors duration-300">
            contact our team
          </Link>
          .
        </p>

      </div>
    </section>
  )
}
