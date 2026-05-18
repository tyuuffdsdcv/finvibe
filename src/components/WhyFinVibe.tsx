'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    id: 'strategy',
    num: '01',
    title: 'STRATEGY\nOVER\nEMOTION',
    body: 'We empower growth-minded investors who think long-term, prefer sustainable gains, and avoid hype-driven trades. Trade with confidence, not luck.',
    tag: 'Intelligent Investing',
    image: '/images/robot.png',
  },
  {
    id: 'investors',
    num: '02',
    title: 'FOR\nAMBITIOUS\nINVESTORS',
    body: 'Not just a brokerage. A premium growth ecosystem built for modern investors who value strategy, insights, and results. Join the premium growth platform.',
    tag: 'Premium Access',
    image: '/images/person.png',
  },
  {
    id: 'toolbox',
    num: '03',
    title: 'YOUR\nGROWTH\nENGINE',
    body: 'Access forex, crypto, stocks, and indices with fast execution, smart insights, and a seamless platform experience. Experience the future of intelligent investing.',
    tag: 'Advanced Platform',
    image: '/images/mt5.png',
  },
]

export default function WhyFinVibe() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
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

      // Feature rows alternate sides
      gsap.utils.toArray<HTMLElement>('.why-row').forEach((row, i) => {
        const dir = i % 2 === 0 ? -60 : 60

        gsap.from(row.querySelector('.why-row-text'), {
          x: dir,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 75%',
          },
        })

        gsap.from(row.querySelector('.why-row-image'), {
          x: -dir,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 75%',
          },
        })

        // Image parallax
        gsap.to(row.querySelector('.why-img-inner'), {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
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
      <div className="why-section-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 mb-20 md:mb-28">
        <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">Why FinVibe</p>
        <div className="overflow-hidden">
          {['THE', 'STRATEGIC', 'DIFFERENCE'].map((w) => (
            <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em] last:mr-0">
              <span className="why-heading-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.9] tracking-tight uppercase text-white">
                {w}
              </span>
            </div>
          ))}
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="origin-left mt-8 w-full h-px bg-white/[0.06]"
        />
      </div>

      {/* ── Feature rows ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 space-y-0">
        {FEATURES.map((f, i) => (
          <div
            key={f.id}
            className="why-row group grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-white/[0.06] py-16 md:py-24"
          >
            {/* Text */}
            <div
              className={`why-row-text flex flex-col justify-center ${
                i % 2 === 0 ? 'lg:pr-20 order-2 lg:order-1' : 'lg:pl-20 order-2 lg:order-2'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="font-heading text-[11px] text-lime/40 uppercase tracking-widest">{f.num}</span>
                <div className="h-px flex-1 bg-white/[0.08]" />
                <span className="font-body text-[11px] text-white/30 uppercase tracking-widest">{f.tag}</span>
              </div>

              <h3 className="font-heading text-[clamp(2.2rem,4vw,4.5rem)] leading-[0.92] uppercase tracking-tight text-white mb-8 whitespace-pre-line group-hover:text-lime/90 transition-colors duration-500">
                {f.title}
              </h3>

              <p className="font-body text-white/40 text-base leading-relaxed max-w-md mb-8">
                {f.body}
              </p>

              <motion.a
                href="#contact"
                whileHover={{ x: 6 }}
                transition={{ duration: 0.3 }}
                className="inline-flex items-center gap-3 text-lime/60 hover:text-lime transition-colors duration-300 font-heading text-[11px] uppercase tracking-widest"
              >
                Learn More →
              </motion.a>
            </div>

            {/* Image */}
            <div
              className={`why-row-image overflow-hidden relative h-[300px] md:h-[400px] lg:h-auto min-h-[340px] ${
                i % 2 === 0 ? 'order-1 lg:order-2' : 'order-1 lg:order-1'
              }`}
            >
              <div className="why-img-inner absolute inset-0 scale-110">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={f.image}
                  alt={f.title}
                  className="w-full h-full object-contain mix-blend-screen opacity-60 group-hover:opacity-80 transition-opacity duration-700"
                />
              </div>

              {/* Lime glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/40" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-lime/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
