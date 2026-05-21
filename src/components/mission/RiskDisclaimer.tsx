'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

const PARAGRAPHS = [
  `An investment in derivatives may mean investors may lose an amount even greater than their original
  investment. Anyone wishing to invest in any of the products mentioned in finvibescapital.com should
  seek their own financial or professional advice. Trading of securities, forex, stock market,
  commodities, options and futures may not be suitable for everyone and involves the risk of losing
  part or all of your money.`,
  `Trading in the financial markets has large potential rewards, but also large potential risk. You must
  be aware of the risks and be willing to accept them in order to invest in the markets. Don't invest
  and trade with money which you can't afford to lose.`,
  `Forex Trading is not allowed in some countries. Before investing your money, make sure whether your
  country is allowing this or not. You are strongly advised to obtain independent financial, legal and
  tax advice before proceeding with any currency or spot metals trade. Nothing in this site should be
  read or construed as constituting advice on the part of Fin Vibes Capital Limited or any of its
  affiliates, directors, officers or employees.`,
]

export default function RiskDisclaimer() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rd-box', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 85%' },
      })

      gsap.from('.rd-para', {
        y: 18,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 80%' },
      })

      // Accent bar reveal
      gsap.from('.rd-accent', {
        scaleY: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 82%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy py-20 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-15" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="rd-box relative border border-white/[0.07] p-8 md:p-12 overflow-hidden">

          {/* Left lime accent bar */}
          <div className="rd-accent origin-top absolute top-0 left-0 w-0.5 h-full"
            style={{ background: 'linear-gradient(to bottom, #ceff00 0%, rgba(206,255,0,0.15) 60%, transparent 100%)' }}
          />

          {/* Corner glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-lime/[0.03] blur-3xl rounded-full pointer-events-none" />

          {/* Label row */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-2 h-2 rounded-full bg-lime/40 mt-1.5 flex-shrink-0" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/45">
              Risk Disclosure &amp; Disclaimer
            </p>
          </div>

          {/* Paragraphs */}
          <div className="space-y-5">
            {PARAGRAPHS.map((para, i) => (
              <p key={i} className="rd-para font-body text-white/28 text-sm leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
