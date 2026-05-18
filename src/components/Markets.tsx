'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MARKETS = [
  {
    id: 'forex',
    name: 'FOREX',
    subtitle: 'Currency Pairs',
    count: '50+',
    desc: 'Trade the world\'s most liquid market. Majors, minors, and exotic currency pairs with tight spreads.',
    image: '/images/FOREX.png',
    highlight: '#ceff00',
  },
  {
    id: 'shares',
    name: 'SHARES',
    subtitle: 'Global Equities',
    count: '200+',
    desc: 'Access blue-chip stocks from NYSE, NASDAQ, LSE, and more. Fractional shares available.',
    image: '/images/SHARES.png',
    highlight: '#ceff00',
  },
  {
    id: 'indices',
    name: 'INDICES',
    subtitle: 'Global Indices',
    count: '15+',
    desc: 'Trade S&P500, NASDAQ, FTSE100, DAX, and other major indices with competitive conditions.',
    image: '/images/INDICES.png',
    highlight: '#ceff00',
  },
  {
    id: 'commodities',
    name: 'COMMODITIES',
    subtitle: 'Raw Materials',
    count: '20+',
    desc: 'Oil, gas, wheat, corn, coffee — diversify with the world\'s most important raw materials.',
    image: '/images/COMMODITIES.png',
    highlight: '#ceff00',
  },
  {
    id: 'metals',
    name: 'METALS',
    subtitle: 'Precious & Industrial',
    count: '8+',
    desc: 'Gold, silver, platinum, palladium. Safe-haven assets and industrial metals in one platform.',
    image: '/images/METALS.png',
    highlight: '#ceff00',
  },
]

export default function Markets() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from('.markets-heading-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.markets-header',
          start: 'top 80%',
        },
      })

      // Horizontal scroll pin (desktop only)
      if (window.innerWidth >= 1024 && trackRef.current) {
        const cards = gsap.utils.toArray<HTMLElement>('.market-card', trackRef.current)
        const cardWidth = 380
        const gap = 24
        const totalScroll = cards.length * (cardWidth + gap) - window.innerWidth + 200

        gsap.to(trackRef.current, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${totalScroll + 400}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })

        // Cards stagger in
        gsap.from(cards, {
          opacity: 0,
          x: 60,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 80%',
            once: true,
          },
        })
      } else {
        // Mobile: vertical stagger
        gsap.from('.market-card', {
          opacity: 0,
          y: 50,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.markets-track',
            start: 'top 80%',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="markets" className="relative bg-navy overflow-hidden">
      {/* Section header */}
      <div className="markets-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-5">
              Trade Everything
            </p>
            <div className="overflow-hidden">
              {['YOUR', 'MARKET', 'UNIVERSE'].map((w) => (
                <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em] last:mr-0">
                  <span className="markets-heading-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.9] tracking-tight uppercase text-white">
                    {w}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="max-w-xs text-white/40 font-body text-sm leading-relaxed">
            Access 300+ instruments across 5 asset classes with institutional-grade execution.
          </p>
        </div>

        {/* Separator */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.08]"
        />
      </div>

      {/* ── Horizontal scroll track ── */}
      <div className="pb-24 md:pb-32">
        <div
          ref={trackRef}
          className="markets-track flex gap-6 px-6 md:px-12 lg:px-24 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {MARKETS.map((m) => (
            <motion.div
              key={m.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="market-card group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] overflow-hidden card-border bg-white/[0.02] cursor-pointer"
            >
              {/* Image */}
              <div className="absolute inset-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="mb-auto flex justify-between items-start pt-4">
                  <span className="font-body text-[11px] uppercase tracking-[0.2em] text-white/30">
                    {m.subtitle}
                  </span>
                  <span className="font-heading text-2xl text-lime/80">{m.count}</span>
                </div>

                <div>
                  <h3 className="font-heading text-4xl uppercase tracking-tight text-white mb-3 group-hover:text-lime transition-colors duration-500">
                    {m.name}
                  </h3>
                  <p className="font-body text-sm text-white/40 leading-relaxed mb-6">{m.desc}</p>

                  <div className="flex items-center gap-2 text-lime/60 group-hover:text-lime transition-colors duration-300">
                    <span className="font-heading text-[11px] uppercase tracking-widest">Trade Now</span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>

              {/* Bottom lime accent */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-lime transition-all duration-500 ease-out" />
            </motion.div>
          ))}

          {/* Final CTA card */}
          <motion.div
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4 }}
            className="market-card group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] border border-lime/20 bg-lime/5 hover:bg-lime/10 transition-colors duration-500 cursor-pointer flex flex-col items-center justify-center p-8"
          >
            <div className="w-16 h-16 rounded-full border border-lime/30 flex items-center justify-center mb-6 group-hover:border-lime/60 transition-all duration-300">
              <span className="text-lime text-2xl">→</span>
            </div>
            <h3 className="font-heading text-2xl uppercase text-white text-center mb-4">
              View All Markets
            </h3>
            <p className="font-body text-sm text-white/40 text-center leading-relaxed">
              300+ instruments. One powerful platform.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
