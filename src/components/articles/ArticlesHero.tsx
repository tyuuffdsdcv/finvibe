'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import t from '@/data/text.json'

const a = t.articles

/**
 * Archive hero.
 *
 * Shares the page-hero grammar used across the site (eyebrow rule, word-split
 * display heading, lime accent line, GSAP clip reveal) but takes a different
 * shape from the FAQ hero on purpose: the artwork bleeds off the right edge at
 * scale instead of sitting contained in a ring, so the two pages read as
 * siblings rather than as the same template twice.
 */
export default function ArticlesHero() {
  const rootRef = useRef<HTMLElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 })

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, { yPercent: 112, duration: 1, ease: 'power4.out' }, i * 0.1)
      })

      tl.from('.ah-rule', { scaleX: 0, duration: 0.7, ease: 'power3.inOut' }, 0.6)
      tl.from('.ah-sub', { opacity: 0, y: 22, duration: 0.85, ease: 'power3.out' }, 0.4)
      tl.from('.ah-art', { opacity: 0, x: 60, duration: 1.4, ease: 'power3.out' }, 0.25)
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden bg-navy"
      aria-labelledby="articles-hero-heading"
    >
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-grid opacity-60" />
        <div className="absolute -top-40 left-[-10%] h-[560px] w-[560px] rounded-full bg-lime/[0.05] blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-navy" />
      </div>

      {/* Artwork, bleeding off the right edge. Sits behind the copy on every
          breakpoint, and is dropped entirely below lg where it would collide
          with the heading rather than sit beside it. */}
      <div
        aria-hidden="true"
        className="ah-art pointer-events-none absolute -right-[8%] top-1/2 hidden h-[130%] w-[54%] -translate-y-1/2 lg:block"
      >
        <Image
          src="/images/chrome-bull-arrow.webp"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 0px, 55vw"
          className="object-contain object-right opacity-[0.55]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/45 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 pb-20 pt-36 md:px-12 md:pb-24 md:pt-44 lg:px-24">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <div className="ah-rule h-px w-6 origin-left bg-lime" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
              {a.hero.eyebrow}
            </p>
          </div>

          <h1 id="articles-hero-heading" aria-label={a.hero.h1}>
            {a.hero.heading.map((line, i) => (
              <span key={line} className="clip-line">
                <span
                  ref={(el) => {
                    lineRefs.current[i] = el
                  }}
                  className={`block font-heading text-[clamp(2.8rem,7.4vw,7.5rem)] uppercase leading-[0.86] tracking-tight ${
                    i === a.hero.heading.length - 1 ? 'text-lime' : 'text-white'
                  }`}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p className="ah-sub mt-8 max-w-2xl font-body text-base leading-relaxed text-white/60 md:text-lg">
            {a.hero.subtext}
          </p>

          <p className="ah-sub mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/35">
            {a.hero.note}
          </p>
        </div>
      </div>
    </section>
  )
}
