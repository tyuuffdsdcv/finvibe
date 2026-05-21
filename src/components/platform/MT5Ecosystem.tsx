'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    id: 'ea',
    icon: '🤖',
    title: 'Expert Advisors (EAs)',
    desc: 'Fully automated trading robots that execute trades 24/7 based on pre-programmed strategies. Available in the MQL5 marketplace.',
    tag: 'Automation',
    accent: 'border-lime/30 hover:border-lime/60',
    glow: 'bg-lime/[0.07] hover:bg-lime/[0.13]',
  },
  {
    id: 'indicators',
    icon: '📊',
    title: 'Technical Indicators',
    desc: 'RSI, MACD, Moving Averages, and thousands of custom indicators for precise market analysis and signal generation.',
    tag: 'Analysis',
    accent: 'border-blue-500/30 hover:border-blue-400/60',
    glow: 'bg-blue-500/[0.07] hover:bg-blue-500/[0.13]',
  },
  {
    id: 'signals',
    icon: '📡',
    title: 'Trading Signals',
    desc: 'Paid and free signal providers. Copy trades automatically from successful traders directly to your account.',
    tag: 'Copy Trading',
    accent: 'border-purple-500/30 hover:border-purple-400/60',
    glow: 'bg-purple-500/[0.07] hover:bg-purple-500/[0.13]',
  },
  {
    id: 'scripts',
    icon: '⚙️',
    title: 'Scripts & Tools',
    desc: 'Utility scripts for instant trade management: close all trades, set SL/TP, manage risk with one click.',
    tag: 'Utilities',
    accent: 'border-orange-500/30 hover:border-orange-400/60',
    glow: 'bg-orange-500/[0.07] hover:bg-orange-500/[0.13]',
  },
]

export default function MT5Ecosystem() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.eco-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.eco-header', start: 'top 80%' },
      })

      if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
        const cardWidth = 360
        const gap = 24
        const totalScroll = PRODUCTS.length * (cardWidth + gap) - window.innerWidth + 200

        gsap.to(trackRef.current, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${totalScroll + 400}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
      }

      gsap.from('.eco-card', {
        opacity: 0,
        x: 60,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.eco-track', start: 'top 80%', once: true },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="mt5-ecosystem" className="relative bg-navy overflow-hidden">

      {/* Header */}
      <div className="eco-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-28 md:pt-40 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">
              MT5 Marketplace
            </p>
            <div>
              {['ECOSYSTEM', 'PRODUCTS'].map(w => (
                <div key={w} className="overflow-hidden">
                  <div className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="eco-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                      {w}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="max-w-xs text-white/40 font-body text-sm leading-relaxed">
            Explore the marketplace of tools, indicators, and automation solutions within the MT5 platform.
          </p>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.08]"
        />
      </div>

      {/* Horizontal scroll track */}
      <div className="pb-28 md:pb-40">
        <div
          ref={trackRef}
          className="eco-track flex gap-6 px-6 md:px-12 lg:px-24 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {PRODUCTS.map(p => (
            <motion.div
              key={p.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className={`eco-card group relative flex-shrink-0 w-[300px] md:w-[360px] h-[420px] border ${p.accent} ${p.glow} overflow-hidden transition-all duration-500 cursor-pointer`}
            >
              <div className="relative z-10 h-full flex flex-col p-8">

                {/* Tag + icon */}
                <div className="flex items-center justify-between mb-auto">
                  <span className="font-body text-[10px] uppercase tracking-[0.2em] text-white/55 border border-white/25 px-3 py-1 rounded-full">
                    {p.tag}
                  </span>
                  <span className="text-4xl">{p.icon}</span>
                </div>

                <div className="mt-auto">
                  <h3 className="font-heading text-xl uppercase tracking-tight text-white mb-3 group-hover:text-lime transition-colors duration-500">
                    {p.title}
                  </h3>
                  <p className="font-body text-sm text-white/40 leading-relaxed mb-6">{p.desc}</p>
                  <div className="flex items-center gap-2 text-white/50 group-hover:text-lime transition-colors duration-300">
                    <span className="font-heading text-[11px] uppercase tracking-widest">Available in MQL5</span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-lime transition-all duration-500" />
            </motion.div>
          ))}

          {/* Final CTA card */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
            className="eco-card group relative flex-shrink-0 w-[300px] md:w-[360px] h-[420px] border border-lime/20 bg-lime/5 hover:bg-lime/10 transition-colors duration-500 cursor-pointer flex flex-col items-center justify-center p-8"
          >
            <div className="w-16 h-16 rounded-full border border-lime/30 flex items-center justify-center mb-6 group-hover:border-lime/70 group-hover:bg-lime/10 transition-all duration-300">
              <span className="text-lime text-2xl">→</span>
            </div>
            <h3 className="font-heading text-2xl uppercase text-white text-center mb-4">
              Explore MQL5 Market
            </h3>
            <p className="font-body text-sm text-white/40 text-center leading-relaxed">
              Thousands of tools, indicators, and EAs in one marketplace.
            </p>
          </motion.div>
        </div>
      </div>

    </section>
  )
}
