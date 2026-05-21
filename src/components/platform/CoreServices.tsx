'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    icon: '⚡',
    title: 'Trading Execution',
    desc: 'Lightning-fast order execution with multiple order types for precise market entry.',
    features: ['Market, Limit & Stop Orders', 'One-Click Trading', 'Depth of Market (DOM)'],
  },
  {
    num: '02',
    icon: '📊',
    title: 'Advanced Charting',
    desc: 'Professional-grade charting tools with 21 timeframes and 80+ built-in indicators.',
    features: ['21 Timeframes (vs 9 in MT4)', '80+ Built-in Indicators', 'Custom Indicator Support'],
  },
  {
    num: '03',
    icon: '🤖',
    title: 'Automated Trading',
    desc: 'Run trading bots (Expert Advisors) and backtest strategies using MQL5.',
    features: ['Expert Advisors (EAs)', 'Strategy Backtesting', 'Algorithmic Trading'],
  },
  {
    num: '04',
    icon: '🎯',
    title: 'Copy Trading',
    desc: 'Subscribe to professional traders and copy their trades automatically.',
    features: ['Copy Professional Traders', 'Signal Subscriptions', 'Beginner-Friendly'],
  },
  {
    num: '05',
    icon: '📰',
    title: 'Market News & Calendar',
    desc: 'Built-in economic calendar and real-time financial news integration.',
    features: ['Economic Calendar', 'Real-Time News Feed', 'Fundamental Analysis'],
  },
  {
    num: '06',
    icon: '📱',
    title: 'Multi-Device Access',
    desc: 'Trade seamlessly across desktop, mobile, and web platforms.',
    features: ['Windows & Mac Desktop', 'iOS & Android Apps', 'Web Terminal'],
  },
]

export default function CoreServices() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.cs-header', start: 'top 80%' },
      })

      gsap.from('.cs-card', {
        opacity: 0,
        y: 60,
        stagger: { amount: 0.55, from: 'start' },
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.cs-grid', start: 'top 82%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="core-services" className="relative bg-navy py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-20" />
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] rounded-full bg-lime/[0.04] blur-[110px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="cs-header mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">The Platform</p>
              <div>
                {['CORE', 'SERVICES', 'IN MT5'].map(line => (
                  <div key={line} className="overflow-hidden">
                    {line.split(' ').map(w => (
                      <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                        <span className="cs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                          {w}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p className="max-w-xs text-white/55 font-body text-sm leading-relaxed">
              Discover the powerful features that make MT5 the preferred choice for professional traders worldwide.
            </p>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            viewport={{ once: true }}
            className="origin-left mt-10 w-full h-px bg-white/[0.12]"
          />
        </div>

        {/* Grid */}
        <div className="cs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map(s => (
            <motion.div
              key={s.num}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="cs-card group relative p-8 border border-white/[0.12] bg-white/[0.05] hover:bg-white/[0.09] hover:border-lime/35 transition-all duration-300 cursor-default"
            >
              {/* Number */}
              <div className="absolute top-6 right-6 font-heading text-[11px] text-white/30 tracking-widest">
                {s.num}
              </div>

              {/* Icon */}
              <div className="relative mb-6 w-12 h-12">
                <div className="w-12 h-12 rounded-xl border border-lime/30 bg-lime/[0.1] flex items-center justify-center group-hover:border-lime/55 group-hover:bg-lime/[0.18] transition-all duration-300">
                  <span className="text-2xl">{s.icon}</span>
                </div>
                <div className="absolute inset-0 rounded-xl bg-lime/10 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="font-heading text-base uppercase tracking-wide text-white mb-3 group-hover:text-lime transition-colors duration-300">
                {s.title}
              </h3>
              <p className="font-body text-sm text-white/55 leading-relaxed mb-5">{s.desc}</p>

              <ul className="space-y-2.5">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime/60 flex-shrink-0" />
                    <span className="font-body text-xs text-white/55">{f}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-lime/50 transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
