'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    num: '01',
    icon: '📝',
    title: 'Register',
    desc: 'Open an account with a secure broker and download the MT5 platform.',
    cta: 'Create Account',
  },
  {
    num: '02',
    icon: '💳',
    title: 'Fund',
    desc: 'Deposit funds using multiple secure payment methods.',
    cta: 'Deposit Funds',
  },
  {
    num: '03',
    icon: '📈',
    title: 'Trade',
    desc: 'Analyze charts, place trades, or copy professional traders.',
    cta: 'Start Trading',
  },
]

export default function GetStarted() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<SVGLineElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.gs-header', start: 'top 80%' },
      })

      gsap.from('.gs-step', {
        opacity: 0,
        y: 50,
        stagger: 0.18,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.gs-steps', start: 'top 82%' },
      })

      if (lineRef.current) {
        const el = lineRef.current
        const length = el.getTotalLength ? el.getTotalLength() : 800
        gsap.set(el, { strokeDasharray: length, strokeDashoffset: length })
        gsap.to(el, {
          strokeDashoffset: 0,
          duration: 1.8,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: '.gs-steps', start: 'top 75%', once: true },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="get-started" className="relative bg-navy py-28 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-20" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-lime/[0.04] blur-[100px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="gs-header text-center mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">Quick Start</p>
          <div>
            {['START TRADING', 'IN 3 STEPS'].map(line => (
              <div key={line} className="overflow-hidden">
                {line.split(' ').map(w => (
                  <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="gs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="gs-steps relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">

          {/* SVG connector line (desktop only) */}
          <div className="hidden md:block absolute top-[52px] left-[calc(16.67%+44px)] right-[calc(16.67%+44px)] pointer-events-none z-0">
            <svg className="w-full" height="4" viewBox="0 0 800 4" preserveAspectRatio="none">
              <line
                ref={lineRef}
                x1="0" y1="2" x2="800" y2="2"
                stroke="rgba(206,255,0,0.4)"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
            </svg>
          </div>

          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="gs-step group relative z-10 flex flex-col items-center text-center p-8 border border-white/[0.14] bg-white/[0.05] hover:border-lime/35 hover:bg-white/[0.09] transition-all duration-300"
            >
              {/* Step icon circle */}
              <div className="relative mb-6">
                <div className="w-[104px] h-[104px] rounded-full border border-lime/30 bg-lime/[0.09] flex items-center justify-center group-hover:border-lime/60 group-hover:bg-lime/[0.16] transition-all duration-300">
                  <span className="text-4xl">{step.icon}</span>
                </div>
                {/* Spinning ring */}
                <div
                  className="absolute inset-[-8px] rounded-full border border-lime/20 animate-spin-slow"
                  style={{ animationDuration: `${9 + i * 3}s` }}
                />
                {/* Number badge */}
                <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-lime text-navy font-heading text-[11px] flex items-center justify-center shadow-lg">
                  {i + 1}
                </div>
              </div>

              <h3 className="font-heading text-2xl uppercase tracking-tight text-white mb-3 group-hover:text-lime transition-colors duration-300">
                {step.title}
              </h3>
              <p className="font-body text-sm text-white/55 leading-relaxed mb-6 max-w-[220px]">{step.desc}</p>

              <a
                href="#"
                className="group/btn flex items-center gap-2 text-lime/60 group-hover:text-lime transition-colors duration-300 font-heading text-[11px] uppercase tracking-widest"
              >
                {step.cta}
                <span className="transform group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 p-8 md:p-12 border border-lime/20 bg-lime/[0.05] flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div>
            <h3 className="font-heading text-2xl md:text-3xl uppercase tracking-tight text-white mb-2">
              Ready to start trading?
            </h3>
            <p className="font-body text-white/55 text-sm">
              Open your account in under 5 minutes. No minimum deposit.
            </p>
          </div>
          <a
            href="#"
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
