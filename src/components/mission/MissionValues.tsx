'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const mv = t.mission.values

const VALUE_PATHS: { d: string; opacity?: number }[][] = [
  [
    { d: 'M20 6 C12.268 6 6 12.268 6 20 C6 27.732 12.268 34 20 34 C27.732 34 34 27.732 34 20 C34 12.268 27.732 6 20 6 Z' },
    { d: 'M20 14 C16.686 14 14 16.686 14 20 C14 23.314 16.686 26 20 26 C23.314 26 26 23.314 26 20 C26 16.686 23.313 14 20 14 Z', opacity: 0.4 },
    { d: 'M20 4 L20 8 M20 32 L20 36 M4 20 L8 20 M32 20 L36 20' },
  ],
  [
    { d: 'M20 4 L34 9 L34 21 C34 29 27 35 20 37 C13 35 6 29 6 21 L6 9 Z' },
    { d: 'M14 20 L18 24 L26 15' },
  ],
  [
    { d: 'M20 4 L24 14 L35 14 L27 21 L30 32 L20 26 L10 32 L13 21 L5 14 L16 14 Z' },
  ],
  [
    { d: 'M20 8 C16 8 13 11 13 15 C13 19 16 22 20 22 C24 22 27 19 27 15 C27 11 24 8 20 8 Z' },
    { d: 'M8 36 C8 29 13 25 20 25 C27 25 32 29 32 36' },
  ],
  [
    { d: 'M5 22 L12 14 L18 20 L26 10 L33 16' },
    { d: 'M5 28 L33 28', opacity: 0.25 },
    { d: 'M33 16 A3 3 0 1 1 33.01 16', opacity: 0.5 },
  ],
  [
    { d: 'M20 6 A14 14 0 1 1 19.999 6 Z' },
    { d: 'M6 20 Q13 12 20 12 Q27 12 34 20 Q27 28 20 28 Q13 28 6 20 Z', opacity: 0.5 },
    { d: 'M6 20 L34 20', opacity: 0.3 },
    { d: 'M20 6 L20 34', opacity: 0.3 },
  ],
]

const VALUES = mv.items.map((item, i) => ({ ...item, paths: VALUE_PATHS[i] }))

export default function MissionValues() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading words clip-reveal
      gsap.from('.mv-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.mv-heading',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      // Label fade-up
      gsap.fromTo('.mv-label',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: '.mv-label', start: 'top 90%', end: 'top 65%', scrub: 1 } }
      )

      // Divider expand
      gsap.fromTo('.mv-divider',
        { scaleX: 0 },
        { scaleX: 1, ease: 'none',
          scrollTrigger: { trigger: '.mv-divider', start: 'top 90%', end: 'top 65%', scrub: 1 } }
      )

      // Cards - each animates in as it scrolls into view
      gsap.utils.toArray<HTMLElement>('.mv-card').forEach((card) => {
        gsap.fromTo(card,
          { y: 90, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 55%', scrub: 1 } }
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="values"
      className="relative bg-navy overflow-hidden py-24 md:py-36"
    >
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute left-0 top-1/3 w-[700px] h-[700px] bg-lime/[0.02] blur-[140px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="mv-label font-body text-[11px] uppercase tracking-[0.3em] text-lime/60 mb-6">
            {mv.eyebrow}
          </p>
          <div className="mv-heading overflow-hidden">
            {mv.heading.map((w) => (
              <div key={w} className="inline-block overflow-hidden mr-[0.3em] last:mr-0">
                <span className="mv-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                  {w}
                </span>
              </div>
            ))}
          </div>
          <div className="mv-divider origin-left mt-6 w-full h-px bg-white/[0.06]" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.05]">
          {VALUES.map((v) => (
            <div
              key={v.num}
              className="mv-card group relative bg-navy p-9 md:p-10 overflow-hidden cursor-default"
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at 50% 120%, rgba(206,255,0,0.04) 0%, transparent 70%)' }}
              />

              {/* Bottom hover line */}
              <div className="absolute bottom-0 left-0 h-0.5 bg-lime/40 w-0 group-hover:w-full transition-all duration-500 ease-out" />

              {/* Faded number */}
              <div className="absolute top-5 right-7 font-heading text-[4.5rem] leading-none text-white/[0.035] select-none pointer-events-none">
                {v.num}
              </div>

              {/* Icon */}
              <div className="relative z-10 mb-7 text-lime/45 group-hover:text-lime transition-colors duration-500">
                <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
                  {v.paths.map((p, pi) => (
                    <path
                      key={pi}
                      d={p.d}
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                      style={{ opacity: p.opacity ?? 1 }}
                    />
                  ))}
                </svg>
              </div>

              {/* Title */}
              <h3 className="relative z-10 font-heading text-[1.45rem] uppercase tracking-tight text-white/75 group-hover:text-white transition-colors duration-400 mb-4">
                {v.title}
              </h3>

              {/* Accent line */}
              <div className="relative z-10 origin-left w-8 h-px bg-lime/30 group-hover:w-14 group-hover:bg-lime/45 transition-all duration-500 mb-5" />

              {/* Body */}
              <p className="relative z-10 font-body text-white/30 text-sm leading-relaxed group-hover:text-white/50 transition-colors duration-500">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
