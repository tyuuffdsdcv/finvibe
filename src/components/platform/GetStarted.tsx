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
  },
  {
    num: '02',
    icon: '💳',
    title: 'Fund',
    desc: 'Deposit funds using multiple secure payment methods.',
  },
  {
    num: '03',
    icon: '📈',
    title: 'Trade',
    desc: 'Analyze charts, place trades, or copy professional traders.',
  },
]

export default function GetStarted() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.gs-header', start: 'top 80%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="get-started" className="relative bg-white py-28 md:py-40">
      <div className="absolute inset-0 bg-dot opacity-[0.06]" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-navy/[0.04] blur-[100px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="gs-header text-center mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-navy/50 mb-6">Quick Start</p>
          <div>
            {['START TRADING', 'IN 3 STEPS'].map(line => (
              <div key={line} className="overflow-hidden">
                {line.split(' ').map(w => (
                  <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="gs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-navy">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="gs-steps flex flex-col md:flex-row items-start justify-center gap-16 md:gap-0">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative flex flex-col items-center text-center md:flex-1">

              {/* Connector line segment — drawn between circles, strictly behind */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-[104px] left-1/2 w-full h-px bg-navy/20 z-0 pointer-events-none" />
              )}

              {/* Circle */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                className="group relative z-10 w-52 h-52 rounded-full border border-navy/20 bg-white flex flex-col items-center justify-center shadow-sm hover:border-navy/50 hover:shadow-md transition-all duration-300"
              >
                {/* Spinning ring */}
                <div
                  className="absolute inset-[-10px] rounded-full border border-dashed border-navy/15 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: `${9 + i * 3}s` }}
                />
                {/* Number badge */}
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-navy text-white font-heading text-[12px] flex items-center justify-center shadow-md z-20">
                  {i + 1}
                </div>
                <span className="text-4xl mb-3">{step.icon}</span>
                <h3 className="font-heading text-base uppercase tracking-tight text-navy group-hover:text-navy/60 transition-colors duration-300">
                  {step.title}
                </h3>
              </motion.div>

              {/* Description */}
              <p className="font-body text-sm text-navy/55 leading-relaxed mt-6 max-w-[160px]">{step.desc}</p>
            </div>
          ))}
        </div>


      </div>
    </section>
  )
}
