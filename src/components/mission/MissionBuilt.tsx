'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IMPROVEMENTS = [
  { num: '01', text: 'Enhancing execution speed and stability', fill: 88 },
  { num: '02', text: 'Expanding market access across global instruments', fill: 76 },
  { num: '03', text: 'Providing trader-focused features and tools', fill: 92 },
  { num: '04', text: 'Delivering responsive and reliable support', fill: 82 },
]

export default function MissionBuilt() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading word reveal
      gsap.from('.mb-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.mb-header', start: 'top 80%' },
      })

      // List items slide in
      gsap.from('.mb-item', {
        x: -50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mb-list', start: 'top 78%' },
      })

      // Progress fill bars animate with scrub
      gsap.utils.toArray<HTMLElement>('.mb-fill').forEach((bar) => {
        const target = Number(bar.dataset.fill ?? 70)
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.4,
            ease: 'power3.out',
            scrollTrigger: { trigger: '.mb-list', start: 'top 75%' },
          }
        )
      })

      // Right panel
      gsap.from('.mb-panel', {
        x: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mb-content', start: 'top 75%' },
      })

      // Panel inner elements stagger
      gsap.from('.mb-panel-item', {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.mb-panel', start: 'top 78%' },
      })

      // Rotating gear icon
      gsap.to('.mb-gear', {
        rotation: 360,
        duration: 18,
        ease: 'none',
        repeat: -1,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy py-24 md:py-36 overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-lime/[0.025] blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="mb-header mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/60 mb-6">Built for Traders</p>
          <div className="overflow-hidden">
            {['DESIGNED', 'FOR', 'GROWTH'].map((w) => (
              <div key={w} className="inline-block clip-line overflow-hidden mr-[0.3em] last:mr-0">
                <span className="mb-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                  {w}
                </span>
              </div>
            ))}
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="origin-left mt-8 w-full h-px bg-white/[0.06]"
          />
        </div>

        {/* Content */}
        <div className="mb-content grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 lg:gap-24 items-start">

          {/* Left: list */}
          <div className="mb-list space-y-0">
            {IMPROVEMENTS.map((item) => (
              <div
                key={item.num}
                className="mb-item group border-b border-white/[0.05] py-7 flex items-center gap-6 cursor-default"
              >
                <span className="font-heading text-[11px] text-lime/25 uppercase tracking-widest min-w-[2.5rem]">
                  {item.num}
                </span>
                <div className="flex-1">
                  <p className="font-body text-white/55 text-base group-hover:text-white/90 transition-colors duration-400 mb-3">
                    {item.text}
                  </p>
                  <div className="h-px bg-white/[0.04] overflow-hidden">
                    <div
                      className="mb-fill h-full bg-gradient-to-r from-lime/50 to-lime/20"
                      data-fill={item.fill}
                      style={{ width: '0%' }}
                    />
                  </div>
                </div>
                <span className="text-white/10 group-hover:text-lime/50 transition-all duration-400 transform group-hover:translate-x-1 text-lg">
                  →
                </span>
              </div>
            ))}
          </div>

          {/* Right: panel */}
          <div className="mb-panel relative">
            <div className="relative overflow-hidden border border-white/[0.07] p-10">
              {/* Glow corner */}
              <div className="absolute -top-24 -right-24 w-56 h-56 bg-lime/[0.06] blur-3xl rounded-full pointer-events-none" />

              {/* Rotating gear in corner */}
              <div className="mb-gear absolute top-8 right-8 opacity-[0.08] pointer-events-none">
                <svg viewBox="0 0 40 40" className="w-14 h-14" fill="none" stroke="#ceff00" strokeWidth="1">
                  <circle cx="20" cy="20" r="6" />
                  <path d="M20 4 L22 10 L26 8 L26 14 L32 12 L30 18 L36 20 L30 22 L32 28 L26 26 L26 32 L22 30 L20 36 L18 30 L14 32 L14 26 L8 28 L10 22 L4 20 L10 18 L8 12 L14 14 L14 8 L18 10 Z" />
                </svg>
              </div>

              <p className="mb-panel-item font-body text-[11px] uppercase tracking-[0.25em] text-lime/45 mb-6">
                Our Goal
              </p>

              <h3 className="mb-panel-item font-heading text-[clamp(1.4rem,2.2vw,2.2rem)] leading-[1.15] uppercase text-white mb-8">
                BUILD LONG-TERM RELATIONSHIPS WITH TRADERS
              </h3>

              <p className="mb-panel-item font-body text-white/35 text-sm leading-relaxed mb-10">
                Our goal is to build long-term relationships with traders who value performance, trust, and
                consistency. We continuously improve our platform to deliver on that promise every single day.
              </p>

              <div className="mb-panel-item flex items-end gap-4">
                <span className="font-heading text-[5.5rem] leading-none text-lime/[0.07] select-none">∞</span>
                <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/15 mb-3">
                  Continuous Improvement
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
