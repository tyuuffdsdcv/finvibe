'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import Image from 'next/image'
import t from '@/data/text.json'

const f = t.faqs

/**
 * FAQ page hero.
 *
 * Follows the established page-hero pattern (eyebrow rule, word-split display
 * heading, lime accent on the final line) and borrows the entrance choreography
 * from `PlatformHero` so the two pages feel like siblings rather than cousins.
 *
 * The visible `<h1>` is the display heading; `hero.h1` from the source document
 * is carried as the accessible name via `aria-label`, because the SEO-facing
 * sentence and the typographic treatment are different shapes of the same
 * thing and duplicating both on screen would just be noise.
 *
 * The search call to action is a plain in-page anchor rather than a callback, so
 * this component stays independent of `FaqBrowser`'s state. `FaqBrowser` watches
 * for that fragment and moves focus into the field itself.
 */
export default function FaqHero() {
  const rootRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, { yPercent: 112, duration: 1, ease: 'power4.out' }, i * 0.1)
      })

      tl.from('.fh-rule', { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, 0.7)
      tl.from('.fh-sub', { opacity: 0, y: 22, duration: 0.8, ease: 'power3.out' }, 0.45)
      tl.from('.fh-cta', { opacity: 0, y: 14, duration: 0.6, ease: 'power3.out' }, 0.65)
      tl.from('.fh-art', { opacity: 0, scale: 0.88, duration: 1.2, ease: 'power3.out' }, 0.3)
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-navy"
      aria-labelledby="faq-hero-heading"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-lime/[0.06] blur-[140px]" />
        <div className="absolute bottom-[-30%] left-[-12%] h-[520px] w-[520px] rounded-full bg-lime/[0.03] blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-20 pt-36 md:px-12 md:pb-24 md:pt-44 lg:px-24">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] xl:gap-20">
          {/* ── Copy ── */}
          <div>
            <div className="mb-7 flex items-center gap-3">
              <div className="fh-rule h-px w-6 origin-left bg-lime" />
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                {f.hero.eyebrow}
              </p>
            </div>

            <h1 id="faq-hero-heading" aria-label={f.hero.h1}>
              {f.hero.heading.map((line, i) => (
                <span key={line} className="clip-line">
                  <span
                    ref={(el) => {
                      lineRefs.current[i] = el
                    }}
                    className={`block font-heading text-[clamp(2.6rem,6.4vw,6.5rem)] uppercase leading-[0.88] tracking-tight ${
                      i === f.hero.heading.length - 1 ? 'text-lime' : 'text-white'
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p className="fh-sub mt-8 max-w-xl font-body text-base leading-relaxed text-white/60 md:text-lg">
              {f.hero.subtext}
            </p>

            <p className="fh-sub mt-4 max-w-xl font-body text-sm leading-relaxed text-white/35">
              {f.hero.note}
            </p>

            <a
              href="#faq-search"
              className="fh-cta group mt-10 inline-flex items-center gap-3 border border-white/20 px-6 py-3.5 font-heading text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-lime/60 hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                className="h-4 w-4"
              >
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M12.8 12.8 17 17" strokeLinecap="round" />
              </svg>
              {f.hero.searchCta}
            </a>
          </div>

          {/* ── Art ──
              Visible at every breakpoint. This is the second cell of the hero
              grid, so below lg it simply stacks under the copy rather than
              sitting behind it, and only the size cap changes. */}
          <div className="fh-art relative" aria-hidden="true">
            <div className="relative mx-auto aspect-square w-full max-w-[248px] sm:max-w-[320px] lg:max-w-[440px]">
              {/* Concentric rings, echoing the mission page treatment */}
              <div className="absolute inset-0 rounded-full border border-lime/[0.08]" />
              <div className="absolute inset-[12%] rounded-full border border-lime/[0.10]" />
              <div className="absolute inset-[24%] rounded-full border border-lime/[0.06]" />
              <div className="animate-spin-slow absolute inset-[6%] rounded-full border border-dashed border-lime/15" />
              <div className="absolute inset-[18%] rounded-full bg-lime/[0.05] blur-3xl" />

              <div className="animate-float absolute inset-[16%]">
                <Image
                  src="/images/finvibe-mark-coin.webp"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 248px, (max-width: 1024px) 320px, 400px"
                  className="object-contain drop-shadow-[0_0_60px_rgba(206,255,0,0.16)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
