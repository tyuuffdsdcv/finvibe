'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MISSION_WORDS = [
  'Our', 'mission', 'is', 'to', 'empower', 'traders', 'with', 'the',
  'tools,', 'speed,', 'and', 'confidence', 'they', 'need', 'to',
  'succeed', 'in', 'fast-moving', 'financial', 'markets', 'by',
  'providing', 'a', 'secure,', 'transparent,', 'and',
  'high-performance', 'trading', 'environment.',
]

export default function MissionStatement() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scroll-driven word-by-word reveal: each word brightens as scroll reaches it
      gsap.to('.ms-word', {
        color: '#ffffff',
        stagger: { each: 0.08, from: 'start' },
        ease: 'none',
        scrollTrigger: {
          trigger: '.ms-text-block',
          start: 'top 75%',
          end: 'bottom 35%',
          scrub: 0.6,
        },
      })

      // Section label
      gsap.from('.ms-label', {
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ms-label', start: 'top 85%' },
      })

      // Body paragraphs
      gsap.from('.ms-body-col', {
        y: 35,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ms-body-grid', start: 'top 80%' },
      })

      // Divider line
      gsap.from('.ms-divider', {
        scaleX: 0,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ms-divider', start: 'top 85%' },
      })

      // Side accent line reveal
      gsap.from('.ms-side-accent', {
        scaleY: 0,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy py-28 md:py-44 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15" />

      {/* Vertical accent on left */}
      <div
        className="ms-side-accent origin-top absolute left-0 top-0 bottom-0 w-px"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(206,255,0,0.18), transparent)' }}
      />

      {/* Ambient glow right */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-lime/[0.025] blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Label */}
        <p className="ms-label font-body text-[11px] uppercase tracking-[0.3em] text-lime/60 mb-14">
          Our Purpose
        </p>

        {/* The word-reveal mission statement */}
        <div className="ms-text-block mb-16 md:mb-24">
          <p className="font-heading text-[clamp(1.5rem,3vw,3.2rem)] leading-[1.2] tracking-tight uppercase max-w-5xl">
            {MISSION_WORDS.map((word, i) => (
              <span
                key={i}
                className="ms-word mr-[0.22em] inline-block"
                style={{ color: 'rgba(255,255,255,0.08)' }}
              >
                {word}
              </span>
            ))}
          </p>
        </div>

        {/* Divider */}
        <div className="ms-divider origin-left w-full h-px bg-white/[0.06] mb-16 md:mb-24" />

        {/* Body grid */}
        <div className="ms-body-grid grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          <div className="ms-body-col md:col-span-2">
            <p className="font-body text-white/45 text-base md:text-lg leading-relaxed">
              Through advanced technology, ultra-fast execution, and competitive conditions, we enable
              traders to focus on making smarter decisions and growing their capital without unnecessary barriers.
            </p>
          </div>
          <div className="ms-body-col">
            <div className="border-l border-white/[0.06] pl-8">
              <p className="font-body text-white/35 text-sm leading-relaxed">
                At our core, we believe trading should be accessible, fair, and efficient for everyone —
                from beginners to seasoned professionals.
              </p>
              <motion.a
                href="#values"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-2 mt-6 text-lime/50 hover:text-lime transition-colors duration-300 font-heading text-[11px] uppercase tracking-widest"
              >
                Explore Our Values →
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
