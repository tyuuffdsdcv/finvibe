'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = ['MISSION', 'VALUES']
const MARQUEE_ITEMS = ['TRANSPARENCY', 'INTEGRITY', 'INNOVATION', 'CLIENT FOCUS', 'RELIABILITY', 'GLOBAL OPPORTUNITY']

export default function MissionHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, { yPercent: 110, duration: 1.1, ease: 'power4.out' }, i * 0.13)
      })

      tl.from('.mh-breadcrumb', { opacity: 0, y: 14, duration: 0.8, ease: 'power3.out' }, 0.2)
      tl.from('.mh-sub', { opacity: 0, y: 20, duration: 0.9, ease: 'power3.out' }, 0.55)
      tl.from('.mh-chip', { opacity: 0, y: -12, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, 0.35)
      tl.from('.mh-scroll', { opacity: 0, duration: 0.8 }, 1.0)
      tl.from('.mh-marquee-wrap', { opacity: 0, duration: 0.7 }, 0.9)

      // Scan line
      gsap.fromTo('.mh-scan', { top: '0%' }, {
        top: '100%',
        duration: 3.5,
        ease: 'none',
        repeat: -1,
        delay: 1,
      })

      // Parallax bg on scroll
      gsap.to('.mh-bg-layer', {
        yPercent: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Headline parallax
      gsap.to('.mh-headline', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy flex flex-col"
    >
      {/* Bg layer */}
      <div className="mh-bg-layer absolute inset-0 scale-110">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute -top-40 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.04] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] rounded-full bg-lime/[0.03] blur-[100px] pointer-events-none" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/10 via-navy/50 to-navy" />

      {/* Scan line */}
      <div className="mh-scan absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime/20 to-transparent pointer-events-none" style={{ top: '0%' }} />

      {/* Orbital ring — top right corner */}
      <div className="absolute top-16 right-8 md:right-16 w-[260px] h-[260px] opacity-[0.12] pointer-events-none">
        <div className="animate-spin-slow w-full h-full">
          <svg viewBox="0 0 260 260" className="w-full h-full" fill="none">
            <circle cx="130" cy="130" r="120" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="6 14" />
            <circle cx="130" cy="130" r="80" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="3 8" />
            <circle cx="130" cy="10" r="3" fill="#ceff00" />
            <circle cx="250" cy="130" r="3" fill="#ceff00" />
            <circle cx="130" cy="250" r="3" fill="#ceff00" />
            <circle cx="10" cy="130" r="3" fill="#ceff00" />
          </svg>
        </div>
      </div>
      {/* Counter-rotating inner ring */}
      <div className="absolute top-16 right-8 md:right-16 w-[260px] h-[260px] opacity-[0.07] pointer-events-none"
        style={{ animation: 'spin-slow 36s linear infinite reverse' }}>
        <svg viewBox="0 0 260 260" className="w-full h-full" fill="none">
          <circle cx="130" cy="130" r="55" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="2 6" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 w-full">

        {/* Breadcrumb */}
        <div className="mh-breadcrumb pt-36 md:pt-40 flex items-center gap-3 font-body text-[11px] uppercase tracking-[0.25em] text-white/25">
          <span>Home</span>
          <span className="w-8 h-px bg-lime/30" />
          <span className="text-lime/60">Mission &amp; Values</span>
        </div>

        {/* Main area */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 items-center">

            {/* Left: headline */}
            <div>
              <div className="mh-headline">
                {/* Large ghost text behind */}
                <div className="pointer-events-none select-none font-heading text-[clamp(5rem,15vw,16rem)] leading-[0.8] uppercase tracking-tight text-white/[0.018] absolute -left-4 top-1/2 -translate-y-1/2 whitespace-nowrap">
                  MISSION
                </div>

                <div className="relative space-y-0">
                  {HEADLINE.map((word, i) => (
                    <div key={word} className="clip-line overflow-hidden leading-none">
                      <span
                        ref={(el) => { lineRefs.current[i] = el }}
                        className={`block font-heading leading-[0.88] tracking-tight uppercase
                          text-[clamp(3.5rem,7.5vw,8.5rem)]
                          ${i === 1 ? 'text-lime' : 'text-white'}`}
                      >
                        {word}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="origin-left mt-8 w-24 h-0.5 bg-lime"
              />

              <p className="mh-sub mt-6 max-w-lg text-white/40 font-body text-base md:text-lg leading-relaxed">
                Transparency. Integrity. Innovation.
                The principles that drive every trade, every decision, every day.
              </p>
            </div>

            {/* Right: floating chips */}
            <div className="hidden lg:flex flex-col gap-4 min-w-[200px]">
              {[
                { label: 'Core Values', value: '6', sub: 'Principles' },
                { label: 'Markets', value: '300+', sub: 'Instruments' },
                { label: 'Coverage', value: '150+', sub: 'Countries' },
              ].map((chip, i) => (
                <motion.div
                  key={chip.label}
                  className="mh-chip bg-navy/80 border border-lime/[0.15] rounded-2xl px-5 py-4 backdrop-blur-lg"
                  whileHover={{ scale: 1.04, borderColor: 'rgba(206,255,0,0.3)' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-[11px] text-white/35 font-body uppercase tracking-widest mb-1">{chip.label}</div>
                  <div className="text-3xl font-heading text-lime leading-none">{chip.value}</div>
                  <div className="text-[11px] text-white/30 font-body mt-1">{chip.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="mh-scroll flex items-center justify-between pb-6 text-[11px] uppercase tracking-widest font-body text-white/20">
          <span>Scroll to explore</span>
          <div className="flex items-center gap-3">
            <span className="w-px h-8 bg-white/10" />
            <span>↓</span>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="mh-marquee-wrap relative border-t border-white/[0.05] bg-white/[0.02] py-3 overflow-hidden">
        <div className="flex animate-ticker-left whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="font-body text-[10px] uppercase tracking-[0.25em] text-white/20 mx-8">
              {item} <span className="text-lime/30 mx-2">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
