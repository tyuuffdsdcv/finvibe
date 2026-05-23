'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    id: 'register',
    num: '1',
    title: 'Register',
    body: 'Open an account and fill in your credentials to access our trading platform.',
  },
  {
    id: 'fund',
    num: '2',
    title: 'Fund',
    body: 'Transfer your funds using multiple payment options for smooth onboarding experience.',
  },
  {
    id: 'trade',
    num: '3',
    title: 'Trade',
    body: 'Trade confidently anytime and work toward achieving your financial freedom.',
  },
]

export default function WhyFinVibe() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.why-heading-word', {
        yPercent: 110,
        stagger: 0.06,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.why-section-header',
          start: 'top 80%',
        },
      })

      gsap.utils.toArray<HTMLElement>('.why-step').forEach((step, i) => {
        gsap.from(step, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: '.why-steps-grid',
            start: 'top 75%',
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why" className="relative bg-navy overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* ── Header ── */}
      <div className="why-section-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-6 text-center">
        <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">Get Started</p>
        <div className="overflow-hidden mb-3">
          {['Sign Up in Minutes,'].map((w) => (
            <div key={w} className="inline-block clip-line overflow-hidden">
              <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-white">
                {w}
              </span>
            </div>
          ))}
        </div>
        <div className="overflow-hidden mb-8">
          {['Start Trading Now!'].map((w) => (
            <div key={w} className="inline-block clip-line overflow-hidden">
              <span className="why-heading-word block font-heading text-[clamp(2.2rem,5vw,5rem)] leading-[0.95] tracking-tight text-lime">
                {w}
              </span>
            </div>
          ))}
        </div>
        <p className="font-body text-white/40 text-base leading-relaxed max-w-xl mx-auto">
          Follow these quick steps to set up your account and start trading with a Global broker.
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.06]"
        />
      </div>

      {/* ── Steps ── */}
      <div className="why-steps-grid max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
        {STEPS.map((step) => (
          <div key={step.id} className="why-step group flex flex-col items-center text-center px-8 py-12 hover:bg-white/[0.02] transition-colors duration-500">
            <span className="font-heading text-[clamp(3.5rem,7vw,6rem)] leading-none text-lime/20 group-hover:text-lime/40 transition-colors duration-500 mb-4 select-none">
              {step.num}
            </span>
            <h3 className="font-heading text-[clamp(1.6rem,2.5vw,2.2rem)] uppercase tracking-tight text-white mb-4 group-hover:text-lime/90 transition-colors duration-500">
              {step.title}
            </h3>
            <p className="font-body text-white/40 text-sm leading-relaxed max-w-xs">
              {step.body}
            </p>
          </div>
        ))}
      </div>

      {/* ── CTA ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mt-16 flex justify-center">
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-3 bg-lime text-navy font-heading text-[13px] uppercase tracking-widest px-8 py-4 hover:bg-lime/90 transition-colors duration-300"
        >
          Open Account →
        </motion.a>
      </div>
    </section>
  )
}
