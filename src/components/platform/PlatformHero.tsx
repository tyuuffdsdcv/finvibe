'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientBlinds from './GradientBlinds'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = ['EXPERIENCE', 'NEXT-GEN', 'TRADING']

const CANDLES = [
  { h: 45, b: 28, g: false }, { h: 60, b: 42, g: true }, { h: 50, b: 35, g: true },
  { h: 75, b: 55, g: true }, { h: 65, b: 45, g: false }, { h: 85, b: 62, g: true },
  { h: 70, b: 48, g: false }, { h: 95, b: 70, g: true }, { h: 80, b: 58, g: true },
  { h: 90, b: 66, g: true }, { h: 72, b: 50, g: false }, { h: 100, b: 78, g: true },
]

const BASE_PRICE = 2341.5

const BLINDS_COLORS = ['#0a0f1a', '#ceff00', '#0a3020', '#0a0f1a']

export default function PlatformHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [price, setPrice] = useState(BASE_PRICE)
  const [priceUp, setPriceUp] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setPrice(prev => {
        const delta = (Math.random() - 0.47) * 2.5
        setPriceUp(delta >= 0)
        return parseFloat((prev + delta).toFixed(2))
      })
    }, 900)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, { yPercent: 110, duration: 1.1, ease: 'power4.out' }, i * 0.12)
      })

      tl.from('.ph-divider', { scaleX: 0, duration: 0.8, ease: 'power3.inOut' }, 0.9)
      tl.from('.ph-sub', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out' }, 0.55)
      tl.from('.ph-cta', { opacity: 0, y: 20, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, 0.7)
      tl.from('.ph-terminal', { opacity: 0, x: 70, duration: 1.3, ease: 'power3.out' }, 0.4)
      tl.from('.ph-candle', {
        scaleY: 0,
        stagger: 0.045,
        duration: 0.5,
        ease: 'power2.out',
        transformOrigin: 'bottom',
      }, 0.75)
      tl.from('.ph-stat-card', { opacity: 0, y: 20, stagger: 0.12, duration: 0.7, ease: 'power3.out' }, 0.95)
      tl.from('.ph-badge', { opacity: 0, y: -16, duration: 0.8, ease: 'power3.out' }, 0.1)

      gsap.to('.ph-bg-layer', {
        yPercent: 22,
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

  const change = price - BASE_PRICE

  return (
    <section ref={containerRef} className="relative w-full h-screen min-h-[700px] overflow-hidden bg-navy">
      {/* Background */}
      <div className="ph-bg-layer absolute inset-0 scale-110">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
          <GradientBlinds
            gradientColors={BLINDS_COLORS}
            angle={35}
            noise={0.18}
            blindCount={20}
            blindMinWidth={50}
            spotlightRadius={0.65}
            spotlightSoftness={1.2}
            spotlightOpacity={0.7}
            mouseDampening={0.25}
            distortAmount={1.5}
            shineDirection="left"
            mixBlendMode="normal"
          />
        </div>
        <div className="absolute -top-24 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.05] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-lime/[0.025] blur-[100px] pointer-events-none" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-navy/50 to-navy pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-transparent to-navy/50 pointer-events-none" />

      <div className="relative z-10 h-full flex flex-col max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Main grid */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-20 items-center">

            {/* Left */}
            <div>
              <div className="space-y-0">
                {HEADLINE.map((word, i) => (
                  <div key={word} className="clip-line overflow-hidden leading-none">
                    <span
                      ref={el => { lineRefs.current[i] = el }}
                      className={`block font-heading leading-[0.88] tracking-tight uppercase text-[clamp(3rem,5.2vw,6rem)] ${
                        i === 2 ? 'text-lime' : 'text-white'
                      }`}
                    >
                      {word}
                    </span>
                  </div>
                ))}
              </div>

              <div className="ph-divider origin-left mt-8 w-20 h-0.5 bg-lime" />

              <p className="ph-sub mt-6 text-white/60 font-body text-base md:text-lg leading-relaxed max-w-md">
                Multi-asset platform, advanced charting, and algorithmic trading — all in one powerful terminal.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#what-is-mt5"
                  className="ph-cta group flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-colors duration-300"
                >
                  Explore MT5
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
                <a
                  href="#core-services"
                  className="ph-cta group flex items-center gap-3 border border-white/30 text-white font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:border-lime/60 hover:text-lime transition-all duration-300"
                >
                  Core Features
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>

            {/* Right — Terminal mockup */}
            <div className="ph-terminal hidden lg:flex flex-col relative">
              <div className="absolute -inset-6 bg-lime/[0.04] blur-3xl rounded-3xl pointer-events-none" />

              <div className="relative z-10 border border-lime/20 bg-navy/80 backdrop-blur-xl rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(206,255,0,0.08)]">

                {/* Title bar */}
                <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-white/[0.04]">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="font-body text-[11px] text-white/50 uppercase tracking-[0.15em]">
                    MetaTrader 5
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
                    <span className="font-body text-[10px] text-lime uppercase tracking-widest">Live</span>
                  </div>
                </div>

                {/* Price row */}
                <div className="flex items-start justify-between px-5 py-4 border-b border-white/[0.08]">
                  <div>
                    <div className="font-body text-[10px] text-white/55 uppercase tracking-[0.2em] mb-1.5">
                      XAU / USD · Spot Gold
                    </div>
                    <div className="font-heading text-[2rem] text-white leading-none tabular-nums">
                      ${price.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-heading text-lg leading-none tabular-nums ${priceUp ? 'text-lime' : 'text-red-400'}`}>
                      {priceUp ? '▲' : '▼'} {Math.abs(change).toFixed(2)}
                    </div>
                    <div className="font-body text-[10px] text-white/50 mt-1">24h Change</div>
                  </div>
                </div>

                {/* Candlestick chart */}
                <div className="px-5 pt-4 pb-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-body text-[9px] text-white/45 uppercase tracking-widest">Price Chart — H1</span>
                    <span className="font-body text-[9px] text-lime/70 uppercase tracking-widest">21 TF</span>
                  </div>
                  <div className="flex items-end gap-[3px] h-20">
                    {CANDLES.map((c, i) => (
                      <div
                        key={i}
                        className="ph-candle flex-1 flex flex-col items-center"
                        style={{ transformOrigin: 'bottom' }}
                      >
                        <div
                          className={c.g ? 'bg-lime/55 w-px' : 'bg-red-400/55 w-px'}
                          style={{ height: Math.max(3, (c.h - c.b) * 0.38) + 'px' }}
                        />
                        <div
                          className={`w-full rounded-sm ${c.g ? 'bg-lime' : 'bg-red-400'}`}
                          style={{ height: c.b * 0.7 + 'px', opacity: 0.75 }}
                        />
                        <div
                          className={c.g ? 'bg-lime/55 w-px' : 'bg-red-400/55 w-px'}
                          style={{ height: '3px' }}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-1.5">
                    {['09:00', '10:30', '12:00', '13:30', '15:00', '16:30'].map(t => (
                      <span key={t} className="font-body text-[8px] text-white/40">{t}</span>
                    ))}
                  </div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-4 border-t border-white/[0.08]">
                  {[
                    { label: 'Spread', value: '0.3' },
                    { label: 'Leverage', value: '1:500' },
                    { label: 'Indicators', value: '80+' },
                    { label: 'EAs', value: '4K+' },
                  ].map(s => (
                    <div key={s.label} className="px-3 py-3 border-r last:border-r-0 border-white/[0.08]">
                      <div className="font-heading text-xs text-lime">{s.value}</div>
                      <div className="font-body text-[8px] text-white/45 uppercase tracking-[0.1em] mt-0.5">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating cards — overlap the terminal card */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="ph-stat-card absolute -top-5 -right-5 z-20 bg-navy/90 border border-lime/30 rounded-xl px-4 py-3.5 shadow-xl shadow-lime/10 backdrop-blur-sm"
              >
                <div className="font-body text-[9px] text-white/55 uppercase tracking-[0.15em] mb-1">Timeframes</div>
                <div className="font-heading text-2xl text-lime">21</div>
                <div className="font-body text-[9px] text-lime/50 mt-0.5">vs 9 in MT4</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="ph-stat-card absolute -bottom-5 -left-5 z-20 bg-navy/90 border border-white/20 rounded-xl px-4 py-3.5 shadow-xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-body text-[9px] text-white/55 uppercase tracking-[0.15em]">Multi-Asset</span>
                </div>
                <div className="font-heading text-xl text-white">4 Classes</div>
              </motion.div>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex items-center justify-between pb-8 text-[11px] uppercase tracking-widest font-body text-white/40">
          <span>Professional. Powerful. Proven.</span>
          <div className="flex items-center gap-3">
            <span>Scroll</span>
            <span className="w-px h-8 bg-white/20" />
            <span>↓</span>
          </div>
        </div>

      </div>
    </section>
  )
}
