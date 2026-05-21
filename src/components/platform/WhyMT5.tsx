'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ADVANTAGES = [
  {
    icon: '⚡',
    title: 'Faster Execution',
    desc: '64-bit multi-threaded architecture delivers superior speed compared to MT4.',
  },
  {
    icon: '🏦',
    title: 'Multi-Asset Support',
    desc: 'Trade Forex, Stocks, Futures, and Options from one platform.',
  },
  {
    icon: '📅',
    title: 'Built-in Economic Calendar',
    desc: 'Integrated fundamental analysis tools with real-time event tracking.',
  },
  {
    icon: '🔬',
    title: 'Advanced Backtesting',
    desc: 'Multi-currency strategy testing with real tick data and optimization.',
  },
  {
    icon: '🔄',
    title: 'Flexible Position Management',
    desc: 'Both hedging and netting systems supported for different strategies.',
  },
  {
    icon: '📉',
    title: 'Depth of Market (DoM)',
    desc: 'Full Level II pricing visibility for professional trading decisions.',
  },
]

const STATS = [
  { end: 21, suffix: '', label: 'Timeframes' },
  { end: 80, suffix: '+', label: 'Indicators' },
  { end: 4, suffix: 'K+', label: 'Expert Advisors' },
  { end: 100, suffix: 'M+', label: 'Users Worldwide' },
]

export default function WhyMT5() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.wmt-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.wmt-header', start: 'top 80%' },
      })

      STATS.forEach((s, i) => {
        const el = counterRefs.current[i]
        if (!el) return
        gsap.fromTo(
          el,
          { textContent: '0' },
          {
            textContent: String(s.end),
            duration: 2.2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: { trigger: '.wmt-stats', start: 'top 80%', once: true },
          }
        )
      })

      gsap.from('.wmt-adv', {
        opacity: 0,
        x: -30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.wmt-grid', start: 'top 80%' },
      })

      gsap.from('.wmt-reality', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.wmt-reality', start: 'top 88%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why-mt5" className="relative bg-navy py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-25" />
      <div className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full bg-lime/[0.04] blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="wmt-header mb-16 md:mb-24">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">Key Advantages</p>
              <div>
                {['WHY TRADERS', 'CHOOSE MT5'].map(line => (
                  <div key={line} className="overflow-hidden">
                    {line.split(' ').map(w => (
                      <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                        <span className="wmt-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                          {w}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <p className="max-w-xs text-white/55 font-body text-sm leading-relaxed">
              Key advantages that set MetaTrader 5 apart from other trading platforms.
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

        {/* Animated stats */}
        <div className="wmt-stats grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16 md:mb-24">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              whileHover={{ borderColor: 'rgba(206,255,0,0.45)', y: -4 }}
              transition={{ duration: 0.3 }}
              className="p-6 md:p-8 border border-white/[0.14] bg-white/[0.06] text-center"
            >
              <div className="font-heading text-[2.8rem] md:text-[3.5rem] leading-none text-lime tabular-nums">
                <span ref={el => { counterRefs.current[i] = el }}>0</span>
                <span>{s.suffix}</span>
              </div>
              <div className="font-body text-xs uppercase tracking-[0.2em] text-white/55 mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Advantages grid */}
        <div className="wmt-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16 md:mb-20">
          {ADVANTAGES.map(a => (
            <motion.div
              key={a.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="wmt-adv group flex gap-5 p-6 border border-white/[0.12] bg-white/[0.05] hover:border-lime/30 hover:bg-white/[0.09] transition-all duration-300"
            >
              <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-lime/25 bg-lime/[0.1] flex items-center justify-center group-hover:border-lime/50 transition-colors duration-300">
                <span className="text-lg">{a.icon}</span>
              </div>
              <div>
                <h4 className="font-heading text-sm uppercase tracking-wide text-white mb-1.5">{a.title}</h4>
                <p className="font-body text-xs text-white/55 leading-relaxed">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reality Check */}
        <div className="wmt-reality border border-yellow-500/40 bg-yellow-500/[0.07] p-8 md:p-10">
          <div className="flex items-start gap-4 mb-8">
            <div className="w-10 h-10 flex-shrink-0 rounded-lg border border-yellow-500/50 bg-yellow-500/15 flex items-center justify-center">
              <span className="text-yellow-400 text-xl">⚠</span>
            </div>
            <div>
              <h3 className="font-heading text-lg uppercase tracking-wide text-yellow-400 mb-1">Reality Check</h3>
              <p className="font-body text-sm text-white/60">
                MT5 is just a platform — it does NOT make you money automatically
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🧠', label: 'Strategy Required', desc: 'You need a proven trading strategy, not just software' },
              { icon: '🛡️', label: 'Risk Management', desc: 'Proper position sizing and stop losses are essential' },
              { icon: '📚', label: 'Experience Matters', desc: 'Most beginners lose money relying on signals without understanding' },
              { icon: '⚖️', label: 'Trading Risk', desc: 'Always educate yourself before investing real capital' },
            ].map(item => (
              <div key={item.label} className="flex flex-col gap-2">
                <div className="flex items-center gap-2 mb-1">
                  <span>{item.icon}</span>
                  <span className="font-heading text-[11px] uppercase tracking-wider text-yellow-400/90">
                    {item.label}
                  </span>
                </div>
                <p className="font-body text-xs text-white/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
