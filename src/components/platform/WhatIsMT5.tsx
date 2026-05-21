'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/* Cardinal positions mapped to 17% inset from each edge — always inside the container */
const ASSET_CARDS = [
  { icon: '💱', label: 'Forex', sub: 'Currencies', style: { top: '17%', left: '50%', transform: 'translate(-50%,-50%)' } },
  { icon: '📊', label: 'Stocks', sub: 'Indices', style: { top: '50%', left: '83%', transform: 'translate(-50%,-50%)' } },
  { icon: '🥇', label: 'Commod.', sub: 'Gold, Oil', style: { top: '83%', left: '50%', transform: 'translate(-50%,-50%)' } },
  { icon: '₿', label: 'Crypto', sub: 'Digital', style: { top: '50%', left: '17%', transform: 'translate(-50%,-50%)' } },
]

export default function WhatIsMT5() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.wmt5-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.wmt5-header', start: 'top 80%' },
      })

      gsap.from('.wmt5-body', {
        opacity: 0,
        y: 28,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.wmt5-left', start: 'top 75%' },
      })

      gsap.from('.wmt5-ring', {
        scale: 0,
        opacity: 0,
        stagger: 0.15,
        duration: 1.1,
        ease: 'power3.out',
        transformOrigin: 'center',
        scrollTrigger: { trigger: '.wmt5-radar', start: 'top 75%' },
      })

      gsap.from('.wmt5-card', {
        opacity: 0,
        scale: 0.5,
        stagger: 0.12,
        duration: 0.8,
        ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.wmt5-radar', start: 'top 72%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="what-is-mt5" className="relative bg-navy py-28 md:py-40 overflow-x-hidden">
      <div className="absolute inset-0 bg-dot opacity-20" />
      <div className="absolute left-0 top-1/4 w-[500px] h-[500px] rounded-full bg-lime/[0.04] blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* Left */}
          <div className="wmt5-left">
            <div className="wmt5-header">
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">The Platform</p>
              {[
                { line: 'WHAT IS', lime: false },
                { line: 'METATRADER', lime: false },
                { line: '5?', lime: true },
              ].map(({ line, lime }) => (
                <div key={line} className="overflow-hidden">
                  {line.split(' ').map(w => (
                    <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                      <span
                        className={`wmt5-word block font-heading text-[clamp(2.4rem,4.5vw,4.8rem)] leading-[0.9] tracking-tight uppercase ${
                          lime ? 'text-lime' : 'text-white'
                        }`}
                      >
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
              viewport={{ once: true }}
              className="origin-left mt-8 mb-8 w-16 h-0.5 bg-lime"
            />

            <p className="wmt5-body font-body text-white/65 text-base leading-relaxed mb-4">
              MetaTrader 5 (MT5) is a multi-asset trading platform developed by MetaQuotes Software — the upgraded
              successor to MT4, designed for trading Forex, Stocks, Commodities, and Cryptocurrencies from a single
              interface.
            </p>
            <p className="wmt5-body font-body text-white/50 text-sm leading-relaxed">
              Whether you are a beginner or professional trader, MT5 provides the tools you need for technical
              analysis, automated trading, and portfolio management.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                { icon: '💱', label: 'Forex (Currencies)' },
                { icon: '🥇', label: 'Commodities' },
                { icon: '📈', label: 'Stocks & Indices' },
                { icon: '₿', label: 'Cryptocurrencies' },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="wmt5-body flex items-center gap-3 border border-lime/25 bg-lime/[0.07] px-4 py-3 hover:border-lime/50 hover:bg-lime/[0.12] transition-all duration-300"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-heading text-[11px] uppercase tracking-wider text-white/80">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Radar display (all cards contained within the box) */}
          <div className="wmt5-radar flex items-center justify-center py-20 lg:py-0">
            {/*
              Container is 420×420px on desktop, 320×320px on mobile.
              Cards are placed at 17% / 50% / 83% from the left — always within bounds.
            */}
            <div className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px]">

              {/* Outer ring at 17% inset */}
              <div
                className="wmt5-ring absolute rounded-full border border-lime/25"
                style={{ inset: '17%' }}
              />
              {/* Middle ring */}
              <div
                className="wmt5-ring absolute rounded-full border border-lime/[0.14]"
                style={{ inset: '30%' }}
              />
              {/* Inner ring */}
              <div
                className="wmt5-ring absolute rounded-full border border-lime/[0.08]"
                style={{ inset: '40%' }}
              />

              {/* Radar sweep on the outer ring */}
              <div
                className="absolute rounded-full pointer-events-none animate-spin-slow"
                style={{
                  inset: '17%',
                  background: 'conic-gradient(from 0deg, transparent 0deg, rgba(206,255,0,0.09) 55deg, transparent 110deg)',
                  animationDuration: '8s',
                }}
              />

              {/* Crosshairs inside the outer ring */}
              <div className="absolute pointer-events-none" style={{ inset: '17%' }}>
                <div className="absolute top-1/2 left-0 right-0 h-px bg-lime/[0.15] -translate-y-px" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-lime/[0.15] -translate-x-px" />
              </div>

              {/* Center badge */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="relative">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-lime/50 bg-navy flex flex-col items-center justify-center"
                  >
                    <span className="font-heading text-lime text-base md:text-xl font-bold leading-none">MT5</span>
                    <span className="font-body text-[7px] text-lime/60 uppercase tracking-widest mt-0.5">
                      Platform
                    </span>
                  </motion.div>
                  <div className="absolute inset-0 rounded-full bg-lime/[0.08] blur-xl" />
                </div>
              </div>

              {/* Asset cards at N / E / S / W — positioned at ring edge, always inside the container */}
              {ASSET_CARDS.map((card, i) => (
                <motion.div
                  key={card.label}
                  className="wmt5-card absolute bg-navy border border-lime/35 rounded-xl px-3 py-2 text-center z-20 min-w-[72px]"
                  style={card.style as React.CSSProperties}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3 + i * 0.65,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.4,
                  }}
                  whileHover={{ scale: 1.1, borderColor: 'rgba(206,255,0,0.7)' }}
                >
                  <div className="text-base md:text-lg mb-0.5">{card.icon}</div>
                  <div className="font-heading text-[9px] uppercase tracking-wider text-white leading-tight">
                    {card.label}
                  </div>
                  <div className="font-body text-[8px] text-white/50 mt-0.5">{card.sub}</div>
                </motion.div>
              ))}

              {/* Lime dots on the ring at cardinal points */}
              {[
                { top: '17%', left: '50%', transform: 'translate(-50%, -50%)' },
                { top: '50%', left: '83%', transform: 'translate(-50%, -50%)' },
                { top: '83%', left: '50%', transform: 'translate(-50%, -50%)' },
                { top: '50%', left: '17%', transform: 'translate(-50%, -50%)' },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full bg-lime/70 z-30"
                  style={pos as React.CSSProperties}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
