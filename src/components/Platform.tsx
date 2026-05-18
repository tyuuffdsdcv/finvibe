'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  { icon: '⚡', title: 'Ultra-Fast Execution', body: 'Industry-leading 1ms execution speed with no requotes.' },
  { icon: '📊', title: 'Advanced Charting', body: 'Full-featured MetaTrader 5 with 80+ technical indicators.' },
  { icon: '🔒', title: 'Segregated Funds', body: 'Your capital is always safe with tier-1 banking partners.' },
  { icon: '🤖', title: 'Algorithmic Trading', body: 'Run Expert Advisors and automate your trading strategies.' },
  { icon: '📱', title: 'Mobile & Desktop', body: 'Trade from anywhere on iOS, Android, Windows, or web.' },
  { icon: '🎯', title: 'Copy Trading', body: 'Follow expert traders and replicate their strategies seamlessly.' },
]

const PLATFORMS = ['MetaTrader 5', 'WebTrader', 'iOS App', 'Android App']

export default function Platform() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.platform-heading-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.platform-header',
          start: 'top 80%',
        },
      })

      gsap.from('.platform-feature', {
        opacity: 0,
        x: -30,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.platform-features-list',
          start: 'top 80%',
        },
      })

      gsap.from('.platform-screenshot', {
        opacity: 0,
        x: 60,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.platform-grid',
          start: 'top 75%',
        },
      })

      gsap.to('.platform-screenshot', {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.from('.platform-badge', {
        opacity: 0,
        y: 20,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.platform-badges',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="platform" className="relative bg-navy overflow-hidden py-24 md:py-36">
      {/* Background elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-lime/[0.03] blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-dot opacity-20" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="platform-header mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">The Platform</p>
          <div>
            {['YOUR PREMIUM', 'GROWTH TOOLBOX'].map((line) => (
              <div key={line} className="overflow-hidden">
                {line.split(' ').map((w) => (
                  <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="platform-heading-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.9] tracking-tight uppercase text-white">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Platform badges */}
        <div className="platform-badges flex flex-wrap gap-3 mb-16">
          {PLATFORMS.map((p) => (
            <div
              key={p}
              className="platform-badge border border-lime/20 px-5 py-2.5 font-heading text-[11px] uppercase tracking-widest text-white/60 hover:border-lime/50 hover:text-lime transition-all duration-300"
            >
              {p}
            </div>
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="platform-grid grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Features list */}
          <div className="platform-features-list grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FEATURES.map((f) => (
              <motion.div
                key={f.title}
                whileHover={{ y: -4, borderColor: 'rgba(206,255,0,0.3)' }}
                transition={{ duration: 0.3 }}
                className="platform-feature group p-6 border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-colors duration-300"
              >
                <div className="text-2xl mb-4">{f.icon}</div>
                <h4 className="font-heading text-sm uppercase tracking-wide text-white mb-2">
                  {f.title}
                </h4>
                <p className="font-body text-xs text-white/40 leading-relaxed">{f.body}</p>
              </motion.div>
            ))}
          </div>

          {/* Platform screenshot */}
          <div className="platform-screenshot relative">
            {/* Glow effect */}
            <div className="absolute inset-4 bg-lime/10 blur-3xl rounded-full animate-pulse-glow" />

            <div className="relative z-10 p-4 border border-lime/10 bg-white/[0.02]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/mobileee.png"
                alt="FinVibe Mobile Platform"
                className="w-full h-auto object-contain max-h-[500px]"
              />
            </div>

            {/* Floating indicator */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-4 md:right-0 bg-lime text-navy font-heading text-xs uppercase tracking-widest px-4 py-3"
            >
              MT5 Powered
            </motion.div>
          </div>

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 md:mt-28 p-8 md:p-12 border border-lime/10 bg-lime/[0.03] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-heading text-2xl md:text-3xl uppercase tracking-tight text-white mb-2">
              Ready to start trading?
            </h3>
            <p className="font-body text-white/40 text-sm">
              Open your account in under 5 minutes. No minimum deposit.
            </p>
          </div>
          <a
            href="#contact"
            className="group flex-shrink-0 flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-widest px-8 py-4 hover:bg-white transition-colors duration-300"
          >
            Open Account Free
            <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
