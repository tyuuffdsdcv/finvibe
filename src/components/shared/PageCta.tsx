import Link from 'next/link'
import { ACCOUNT_URLS } from '@/lib/navigation'

/**
 * Closing call-to-action band.
 *
 * Shared by `/faqs`, `/news` and `/articles` so all three pages end on the same
 * note instead of each inventing its own. `CTA.tsx` is deliberately left alone:
 * that one is bound to the home page's scroll choreography and full-bleed art,
 * where this is a quiet section-scale band meant to sit above the risk
 * disclosure without competing with it.
 *
 * `secondary` may be an internal route or an absolute URL; the client portal is
 * a separate deployment, so external destinations are marked as such.
 */
export default function PageCta({
  eyebrow,
  heading,
  subtext,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: {
  eyebrow: string
  heading: string
  subtext: string
  primaryLabel: string
  /** Defaults to the registration portal. */
  primaryHref?: string
  secondaryLabel: string
  secondaryHref: string
}) {
  const primary = primaryHref ?? ACCOUNT_URLS.register

  return (
    <section aria-labelledby="page-cta-heading" className="relative overflow-hidden bg-navy">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-dot opacity-[0.5]" />
        <div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-lime/[0.05] blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-24">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-white/[0.02] px-6 py-14 md:px-12 md:py-20">
          {/* Hairline top edge, fading out from the centre. */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/60 to-transparent"
          />

          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-7 flex items-center justify-center gap-3">
              <div className="h-px w-6 bg-lime" />
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                {eyebrow}
              </p>
              <div className="h-px w-6 bg-lime" />
            </div>

            <h2
              id="page-cta-heading"
              className="font-heading text-[clamp(1.7rem,4vw,3.25rem)] uppercase leading-[1.02] tracking-tight text-white"
            >
              {heading}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl font-body text-sm leading-relaxed text-white/55 md:text-base">
              {subtext}
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <PrimaryAction href={primary} label={primaryLabel} />
              <SecondaryAction href={secondaryHref} label={secondaryLabel} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PRIMARY_CLASS =
  'group inline-flex w-full items-center justify-center gap-2 bg-lime px-8 py-4 font-heading text-[11px] uppercase tracking-[0.2em] text-navy transition-colors duration-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:w-auto'

const SECONDARY_CLASS =
  'group inline-flex w-full items-center justify-center gap-2 border border-white/20 px-8 py-4 font-heading text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-lime/60 hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime sm:w-auto'

const Arrow = () => (
  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
)

function PrimaryAction({ href, label }: { href: string; label: string }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={PRIMARY_CLASS}>
        {label}
        <Arrow />
      </a>
    )
  }
  return (
    <Link href={href} className={PRIMARY_CLASS}>
      {label}
      <Arrow />
    </Link>
  )
}

function SecondaryAction({ href, label }: { href: string; label: string }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={SECONDARY_CLASS}>
        {label}
        <Arrow />
      </a>
    )
  }
  return (
    <Link href={href} className={SECONDARY_CLASS}>
      {label}
      <Arrow />
    </Link>
  )
}
