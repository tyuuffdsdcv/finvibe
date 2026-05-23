'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Value {
  num: string
  title: string
  body: string
  paths: { d: string; opacity?: number }[]
}

const VALUES: Value[] = [
  {
    num: '01',
    title: 'Transparency',
    body: 'No hidden fees, no confusing conditions. Just fair pricing, tight spreads, and full clarity on every trade.',
    paths: [
      { d: 'M20 6 C12.268 6 6 12.268 6 20 C6 27.732 12.268 34 20 34 C27.732 34 34 27.732 34 20 C34 12.268 27.732 6 20 6 Z' },
      { d: 'M20 14 C16.686 14 14 16.686 14 20 C14 23.314 16.686 26 20 26 C23.314 26 26 23.314 26 20 C26 16.686 23.314 14 20 14 Z', opacity: 0.4 },
      { d: 'M20 4 L20 8 M20 32 L20 36 M4 20 L8 20 M32 20 L36 20' },
    ],
  },
  {
    num: '02',
    title: 'Integrity',
    body: 'Trust is everything in trading. We operate with honesty, accountability, and a commitment to protecting our clients at all times.',
    paths: [
      { d: 'M20 4 L34 9 L34 21 C34 29 27 35 20 37 C13 35 6 29 6 21 L6 9 Z' },
      { d: 'M14 20 L18 24 L26 15' },
    ],
  },
  {
    num: '03',
    title: 'Innovation',
    body: 'Markets evolve and so do we. We leverage modern technology and continuously upgrade our platform to give traders a competitive edge.',
    paths: [
      { d: 'M20 4 L24 14 L35 14 L27 21 L30 32 L20 26 L10 32 L13 21 L5 14 L16 14 Z' },
    ],
  },
  {
    num: '04',
    title: 'Client Focus',
    body: 'Our traders come first, always. From seamless performance to dedicated support, every decision we make improves your experience.',
    paths: [
      { d: 'M20 8 C16 8 13 11 13 15 C13 19 16 22 20 22 C24 22 27 19 27 15 C27 11 24 8 20 8 Z' },
      { d: 'M8 36 C8 29 13 25 20 25 C27 25 32 29 32 36' },
    ],
  },
  {
    num: '05',
    title: 'Reliability',
    body: 'In trading, every second matters. Our infrastructure is built for speed, stability, and consistent execution even during high market volatility.',
    paths: [
      { d: 'M5 22 L12 14 L18 20 L26 10 L33 16' },
      { d: 'M5 28 L33 28', opacity: 0.25 },
      { d: 'M33 16 A3 3 0 1 1 33.01 16', opacity: 0.5 },
    ],
  },
  {
    num: '06',
    title: 'Global Opportunity',
    body: 'We open the doors to global financial markets. Trade Forex, commodities, indices, metals, and more from one powerful platform.',
    paths: [
      { d: 'M20 6 A14 14 0 1 1 19.999 6 Z' },
      { d: 'M6 20 Q13 12 20 12 Q27 12 34 20 Q27 28 20 28 Q13 28 6 20 Z', opacity: 0.5 },
      { d: 'M6 20 L34 20', opacity: 0.3 },
      { d: 'M20 6 L20 34', opacity: 0.3 },
    ],
  },
]

export default function MissionValues() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=250%',
          scrub: 1,
          pin: stickyRef.current,
          anticipatePin: 1,
        },
      })

      // ── Header ──
      tl.from('.mv-label',   { opacity: 0, y: 20,        duration: 0.3 }, 0)
      tl.from('.mv-word',    { yPercent: 110, stagger: 0.1, duration: 0.5 }, 0.1)
      tl.from('.mv-divider', { scaleX: 0,                 duration: 0.4 }, 0.5)

      // ── Cards — row 1 (0,1,2) then row 2 (3,4,5) ──
      ;[0, 1].forEach((row) => {
        const base = 0.9 + row * 0.9
        const indices = row === 0 ? [0, 1, 2] : [3, 4, 5]

        // All 3 cards in the row slide up together
        tl.from(indices.map((i) => `.mv-card-${i}`), { y: 70, opacity: 0, stagger: 0.06, duration: 0.45 }, base)

        // Icons draw in together
        tl.from(indices.map((i) => `.mv-path-${i}`), {
          strokeDashoffset: 200,
          opacity: 0,
          stagger: 0.06,
          duration: 0.35,
        }, base + 0.15)

        // Titles together
        tl.from(indices.map((i) => `.mv-title-${i}`), { opacity: 0, x: -20, stagger: 0.06, duration: 0.3 }, base + 0.25)

        // Accent lines together
        tl.from(indices.map((i) => `.mv-line-${i}`), { scaleX: 0, stagger: 0.06, duration: 0.25 }, base + 0.35)

        // Body text together
        tl.from(indices.map((i) => `.mv-body-${i}`), { opacity: 0, y: 16, stagger: 0.06, duration: 0.3 }, base + 0.4)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="values"
      className="relative bg-navy overflow-hidden"
      style={{ height: '350vh' }}
    >
      <div ref={stickyRef} className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
        <div className="absolute left-0 top-1/3 w-[700px] h-[700px] bg-lime/[0.02] blur-[140px] rounded-full pointer-events-none" />

        <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16">

          {/* Header */}
          <div className="mb-12 md:mb-16">
            <p className="mv-label font-body text-[11px] uppercase tracking-[0.3em] text-lime/60 mb-6">
              What Drives Us
            </p>
            <div className="overflow-hidden">
              {['OUR', 'CORE', 'VALUES'].map((w) => (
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
            {VALUES.map((v, i) => (
              <div
                key={v.num}
                className={`mv-card-${i} group relative bg-navy p-9 md:p-10 overflow-hidden cursor-default`}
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
                        className={`mv-path-${i}`}
                        d={p.d}
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="none"
                        strokeDasharray="200"
                        style={{ opacity: p.opacity ?? 1 }}
                      />
                    ))}
                  </svg>
                </div>

                {/* Title */}
                <h3 className={`mv-title-${i} relative z-10 font-heading text-[1.45rem] uppercase tracking-tight text-white/75 group-hover:text-white transition-colors duration-400 mb-4`}>
                  {v.title}
                </h3>

                {/* Accent line */}
                <div className={`mv-line-${i} relative z-10 origin-left w-8 h-px bg-lime/30 group-hover:w-14 group-hover:bg-lime/45 transition-all duration-500 mb-5`} />

                {/* Body */}
                <p className={`mv-body-${i} relative z-10 font-body text-white/30 text-sm leading-relaxed group-hover:text-white/50 transition-colors duration-500`}>
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
