'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PRODUCTS = [
  {
    id: 'ea',
    num: '01',
    title: 'Expert Advisors (EAs)',
    desc: 'Fully automated trading robots that execute trades 24/7 based on pre-programmed strategies. Available in the MQL5 marketplace.',
    tag: 'Automation',
    accent: 'from-lime to-lime/60',
    tagStyle: 'bg-lime/20 text-lime border border-lime/30',
    large: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 9h.01M15 9h.01M9 15h6" />
        <circle cx="12" cy="12" r="1" />
      </svg>
    ),
  },
  {
    id: 'indicators',
    num: '02',
    title: 'Technical Indicators',
    desc: 'RSI, MACD, Moving Averages, and thousands of custom indicators for precise market analysis and signal generation.',
    tag: 'Analysis',
    accent: 'from-blue-500 to-blue-400',
    tagStyle: 'bg-blue-500/15 text-blue-400 border border-blue-500/25',
    image: '/images/indicators-3d.svg',
    glowColor: 'bg-blue-500/10 group-hover:bg-blue-500/20',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    id: 'signals',
    num: '03',
    title: 'Trading Signals',
    desc: 'Paid and free signal providers. Copy trades automatically from successful traders directly to your account.',
    tag: 'Copy Trading',
    accent: 'from-purple-500 to-purple-400',
    tagStyle: 'bg-purple-500/15 text-purple-400 border border-purple-500/25',
    image: '/images/signals-3d.svg',
    glowColor: 'bg-purple-500/10 group-hover:bg-purple-500/20',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M5.636 5.636a9 9 0 1 0 12.728 0" />
        <path d="M8.464 8.464a5 5 0 1 0 7.072 0" />
        <line x1="12" y1="12" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    id: 'scripts',
    num: '04',
    title: 'Scripts & Tools',
    desc: 'Utility scripts for instant trade management: close all trades, set SL/TP, manage risk with one click.',
    tag: 'Utilities',
    accent: 'from-orange-500 to-orange-400',
    tagStyle: 'bg-orange-500/15 text-orange-400 border border-orange-500/25',
    image: '/images/tools-3d.svg',
    glowColor: 'bg-orange-500/10 group-hover:bg-orange-500/20',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M12 2v2m0 18v-2m7.07-2.07l-1.41-1.41M4.93 19.07l1.41-1.41M22 12h-2M4 12H2" />
      </svg>
    ),
  },
]

export default function MT5Ecosystem() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading word reveal
      gsap.from('.eco-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.eco-header', start: 'top 82%' },
      })

      // Each card scrubs in/out with scroll - same pattern as WhatIsMT5 image
      gsap.utils.toArray<HTMLElement>('.eco-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 95%',
              end: 'top 55%',
              scrub: 1,
            },
          }
        )
      })

      // CTA strip
      gsap.fromTo(
        '.eco-cta',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.eco-cta',
            start: 'top 95%',
            end: 'top 60%',
            scrub: 1,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const [ea, ...rest] = PRODUCTS

  return (
    <section
      ref={sectionRef}
      id="mt5-ecosystem"
      className="relative bg-white overflow-hidden"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #d4d4d4 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.45,
        }}
      />

      {/* Lime glow at top edge */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[2px] bg-gradient-to-r from-transparent via-lime to-transparent opacity-60" />

      {/* Header */}
      <div className="eco-header relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-28 md:pt-40 pb-14">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-lime inline-block" />
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-neutral-500">
                MT5 Marketplace
              </p>
            </div>
            <div>
              {['ECOSYSTEM', 'PRODUCTS'].map(w => (
                <div key={w} className="overflow-hidden">
                  <div className="inline-block overflow-hidden mr-[0.25em]">
                    <span className="eco-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.88] tracking-tight uppercase text-neutral-900">
                      {w}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-5">
            <p className="max-w-xs text-neutral-500 font-body text-sm leading-relaxed md:text-right">
              Explore the marketplace of tools, indicators, and automation solutions within the MT5 platform.
            </p>
            <span className="font-body text-xs uppercase tracking-[0.2em] text-neutral-400 border border-neutral-200 px-4 py-2">
              4 Product Categories
            </span>
          </div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="origin-left mt-12 w-full h-px bg-neutral-300"
        />
      </div>

      {/* Bento Grid */}
      <div className="eco-bento relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pb-28 md:pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">

          {/* Large card - EA (col-span-2, row-span-2) */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="eco-card lg:col-span-2 lg:row-span-2 group relative border border-white/[0.08] bg-navy overflow-hidden cursor-pointer transition-colors duration-500 hover:border-lime/40 min-h-[320px] lg:min-h-[560px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-lime/[0.06] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-lime to-lime/40 transition-all duration-700 ease-out" />
            <span className="absolute bottom-4 right-6 font-heading text-[7rem] lg:text-[11rem] leading-none text-white/[0.04] select-none pointer-events-none group-hover:text-lime/[0.08] transition-colors duration-500">
              {ea.num}
            </span>

            {/* Bitcoin orbital illustration */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block absolute right-8 top-1/2 -translate-y-1/2 w-[220px] h-[220px] lg:w-[300px] lg:h-[300px] pointer-events-none select-none opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            >
              {/* Lime radial glow behind coin */}
              <div className="absolute inset-0 rounded-full bg-lime/10 blur-3xl group-hover:bg-lime/20 transition-colors duration-700" />
              <img
                src="/images/Max_a_make_the_background___1_-removebg-preview.png"
                alt=""
                className="relative w-full h-full object-contain drop-shadow-[0_0_40px_rgba(190,255,0,0.25)] group-hover:drop-shadow-[0_0_60px_rgba(190,255,0,0.45)] transition-all duration-700"
              />
            </motion.div>

            <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-10 lg:p-12">
              <div className="flex items-start justify-between">
                <span className={`font-body text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full ${ea.tagStyle}`}>
                  {ea.tag}
                </span>
                <div className="w-11 h-11 rounded-xl border border-white/10 bg-white/[0.05] flex items-center justify-center text-white/50 group-hover:border-lime/50 group-hover:bg-lime/[0.1] group-hover:text-lime transition-all duration-300">
                  {ea.icon}
                </div>
              </div>

              <div className="mt-auto">
                <h3 className="font-heading text-[clamp(1.6rem,3vw,2.8rem)] uppercase tracking-tight text-white mb-4 leading-tight group-hover:text-lime transition-colors duration-500">
                  {ea.title}
                </h3>
                <p className="font-body text-sm text-white/40 leading-relaxed max-w-md mb-8">
                  {ea.desc}
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-[11px] uppercase tracking-widest text-white/40 group-hover:text-white transition-colors duration-300">
                    Available in MQL5
                  </span>
                  <span className="w-8 h-px bg-white/20 group-hover:w-16 group-hover:bg-lime transition-all duration-500" />
                  <span className="text-white/40 group-hover:text-lime group-hover:translate-x-2 transition-all duration-300">→</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cards 02 & 03 - right column, rows 1-2 */}
          {rest.slice(0, 2).map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="eco-card group relative border border-white/[0.08] bg-navy overflow-hidden cursor-pointer transition-colors duration-500 hover:border-white/20 min-h-[260px]"
            >
              <div className={`absolute top-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${p.accent} transition-all duration-700 ease-out`} />
              <span className="absolute bottom-3 right-5 font-heading text-[4.5rem] leading-none text-white/[0.04] select-none pointer-events-none group-hover:text-white/[0.07] transition-colors duration-500">
                {p.num}
              </span>

              {/* Floating illustration */}
              {p.image && (
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 w-[130px] h-[130px] pointer-events-none select-none opacity-55 group-hover:opacity-90 transition-opacity duration-500"
                >
                  <div className={`absolute inset-0 rounded-full blur-2xl transition-colors duration-700 ${p.glowColor}`} />
                  <img src={p.image} alt="" className="relative w-full h-full object-contain" />
                </motion.div>
              )}

              <div className="relative z-10 h-full flex flex-col justify-between p-7">
                <div className="flex items-start justify-between mb-6">
                  <span className={`font-body text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full ${p.tagStyle}`}>
                    {p.tag}
                  </span>
                  <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.05] flex items-center justify-center text-white/40 group-hover:text-white/80 group-hover:bg-white/[0.1] transition-all duration-300">
                    {p.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-heading text-xl uppercase tracking-tight text-white mb-2.5 group-hover:text-lime transition-colors duration-400">
                    {p.title}
                  </h3>
                  <p className="font-body text-xs text-white/40 leading-relaxed mb-5">{p.desc}</p>
                  <div className="flex items-center gap-2 text-white/40 group-hover:text-white/80 transition-colors duration-300">
                    <span className="font-heading text-[10px] uppercase tracking-widest">Available in MQL5</span>
                    <span className="group-hover:translate-x-1.5 transition-transform duration-300 text-sm">→</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Row 3: Card 04 + CTA side by side */}
          {/* Scripts card - col-span-1 */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="eco-card group relative border border-white/[0.08] bg-navy overflow-hidden cursor-pointer transition-colors duration-500 hover:border-white/20 min-h-[220px]"
          >
            <div className={`absolute top-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${rest[2].accent} transition-all duration-700 ease-out`} />
            <span className="absolute bottom-3 right-5 font-heading text-[4.5rem] leading-none text-white/[0.04] select-none pointer-events-none group-hover:text-white/[0.07] transition-colors duration-500">
              {rest[2].num}
            </span>

            {/* Floating illustration */}
            {rest[2].image && (
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 w-[120px] h-[120px] pointer-events-none select-none opacity-55 group-hover:opacity-90 transition-opacity duration-500"
              >
                <div className={`absolute inset-0 rounded-full blur-2xl transition-colors duration-700 ${rest[2].glowColor}`} />
                <img src={rest[2].image} alt="" className="relative w-full h-full object-contain" />
              </motion.div>
            )}

            <div className="relative z-10 h-full flex flex-col justify-between p-7">
              <div className="flex items-start justify-between mb-6">
                <span className={`font-body text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full ${rest[2].tagStyle}`}>
                  {rest[2].tag}
                </span>
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.05] flex items-center justify-center text-white/40 group-hover:text-white/80 group-hover:bg-white/[0.1] transition-all duration-300">
                  {rest[2].icon}
                </div>
              </div>
              <div>
                <h3 className="font-heading text-xl uppercase tracking-tight text-white mb-2.5 group-hover:text-lime transition-colors duration-400">
                  {rest[2].title}
                </h3>
                <p className="font-body text-xs text-white/40 leading-relaxed mb-5">{rest[2].desc}</p>
                <div className="flex items-center gap-2 text-white/40 group-hover:text-white/80 transition-colors duration-300">
                  <span className="font-heading text-[10px] uppercase tracking-widest">Available in MQL5</span>
                  <span className="group-hover:translate-x-1.5 transition-transform duration-300 text-sm">→</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA - col-span-2, same row as Scripts */}
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="eco-cta group lg:col-span-2 relative border border-neutral-900 bg-neutral-900 overflow-hidden cursor-pointer min-h-[220px] flex items-center"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
            <div className="absolute right-0 top-0 w-[400px] h-full bg-gradient-to-l from-lime/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between px-10 md:px-12 py-10 gap-6">
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.3em] text-white/40 mb-2">
                  Explore Everything
                </p>
                <h3 className="font-heading text-2xl md:text-3xl uppercase tracking-tight text-white">
                  Discover the MQL5 Market
                </h3>
              </div>

              <div className="flex items-center gap-5 flex-shrink-0">
                <span className="font-body text-sm text-white/50 hidden md:block">
                  Thousands of tools, indicators &amp; EAs
                </span>
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-lime group-hover:bg-lime/10 transition-all duration-400">
                  <span className="text-white group-hover:text-lime group-hover:translate-x-0.5 transition-all duration-300 text-lg">→</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
