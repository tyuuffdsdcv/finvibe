'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const PILLARS = [
  {
    num: '01',
    title: 'Strategy First',
    body: 'We empower growth-minded investors who think long-term, prefer sustainable gains, and avoid hype-driven trades.',
  },
  {
    num: '02',
    title: 'Smart Insights',
    body: 'AI-powered market analysis and real-time data feed your decisions with precision — not guesswork.',
  },
  {
    num: '03',
    title: 'Premium Access',
    body: 'Forex, stocks, indices, commodities, and metals. One ecosystem. Limitless opportunity.',
  },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main heading letter-by-letter stagger
      gsap.from('.about-word', {
        yPercent: 100,
        stagger: 0.07,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-heading',
          start: 'top 80%',
        },
      })

      // Image clip-path reveal
      gsap.from('.about-image-clip', {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.4,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.about-image-clip',
          start: 'top 75%',
        },
      })

      // Image parallax
      gsap.to('.about-image-inner', {
        yPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-image-clip',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Pillar cards stagger in
      gsap.from('.about-pillar', {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-pillars',
          start: 'top 80%',
        },
      })

      // Paragraph reveal
      gsap.from('.about-body', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-body',
          start: 'top 85%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="relative bg-navy overflow-hidden py-24 md:py-36">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-lime/[0.03] blur-[100px] pointer-events-none" />
      <div className="absolute inset-0 bg-dot opacity-40" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* ── Top grid: heading + image ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-end">

          {/* Heading */}
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">
              Our Philosophy
            </p>
            <div className="about-heading overflow-hidden">
              {['NOT', 'JUST', 'A', 'BROKERAGE.'].map((w, i) => (
                <div key={i} className="clip-line overflow-hidden inline-block mr-[0.3em] last:mr-0">
                  <span className="about-word inline-block font-heading text-[clamp(2.8rem,6vw,6.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                    {w}
                  </span>
                </div>
              ))}
            </div>

            <p className="about-body mt-8 text-white/50 font-body text-lg leading-relaxed max-w-md">
              Fin Vibes is built on the belief that real financial success comes from strategy,
              insight, and access — not speculation. We are the key to strategic financial growth.
            </p>

            <div className="about-body mt-10 flex items-center gap-6">
              <a href="#markets" className="group flex items-center gap-3 text-lime font-heading text-[11px] uppercase tracking-widest hover-line">
                Discover Our Markets
                <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="about-image-clip overflow-hidden relative" style={{ clipPath: 'inset(0% 0 0 0)' }}>
            <div className="about-image-inner scale-110">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/guys_.png"
                alt="FinVibe traders"
                className="w-full h-[420px] lg:h-[520px] object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-transparent" />
            </div>

            {/* Floating badge on image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
              className="absolute bottom-6 left-6 bg-lime text-navy font-heading text-sm uppercase tracking-widest px-5 py-3"
            >
              Premium Growth Ecosystem
            </motion.div>
          </div>
        </div>

        {/* ── Pillars ── */}
        <div className="about-pillars mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.06]">
          {PILLARS.map((p) => (
            <div key={p.num} className="about-pillar group bg-navy p-8 md:p-10 hover:bg-white/[0.03] transition-colors duration-500 cursor-default">
              <div className="flex items-start justify-between mb-6">
                <span className="font-heading text-[11px] text-lime/50 uppercase tracking-widest">{p.num}</span>
                <span className="w-8 h-8 rounded-full border border-lime/20 flex items-center justify-center text-lime/40 group-hover:border-lime/50 group-hover:text-lime transition-all duration-300">
                  →
                </span>
              </div>
              <h3 className="font-heading text-xl uppercase tracking-wide text-white mb-3">{p.title}</h3>
              <p className="font-body text-white/40 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
