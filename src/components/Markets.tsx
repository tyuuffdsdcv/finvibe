'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { settleForReducedMotion } from '@/lib/motion'
import { setupSection } from '@/lib/section-setup'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const m = t.markets

const MARKET_IMAGES = [
  '/images/COMMODITIES.png',
  '/images/FOREX.png',
  '/images/METALS.png',
  '/images/INDICES.png',
  '/images/SHARES.png',
]

const MARKETS = m.items.map((item, i) => ({
  ...item,
  image: MARKET_IMAGES[i],
  highlight: '#ceff00',
}))

export default function Markets() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.from('.markets-heading-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.markets-heading',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      // Horizontal scroll pin (lg desktop only)
      // pinRef (cards container) is h-screen on desktop so the pinned element
      // always fills the viewport exactly - no cutoff regardless of laptop height
      if (window.innerWidth >= 1024 && trackRef.current && pinRef.current) {
        const totalScroll = trackRef.current.scrollWidth - window.innerWidth

        gsap.to(trackRef.current, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        // Cards stagger in
        const cards = gsap.utils.toArray<HTMLElement>('.market-card', trackRef.current)
        gsap.from(cards, {
          opacity: 0,
          x: 60,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 80%',
          },
        })
      } else {
        // Mobile/tablet: native horizontal scroll (CSS handles it), just animate in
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
    settleForReducedMotion(ctx)

    return () => ctx.revert()
  }), [])

  return (
    <section ref={sectionRef} id="markets" className="relative bg-navy">
      {/* Section header */}
      <div className="markets-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <h2 className="markets-heading">
              {m.heading.map((line) => (
                <span key={line} className="clip-line overflow-hidden">
                  <span className="markets-heading-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                    {line}
                  </span>
                </span>
              ))}
            </h2>
          </div>
          <p className="max-w-xs text-white/40 font-body text-sm leading-relaxed">
            {m.subtext}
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
      {/* lg:h-screen makes the pinned element fill the viewport exactly so cards
          are never clipped on laptop-height screens. lg:overflow-x-hidden clips
          the GSAP translation; mobile uses overflow-x-auto for native swipe. */}
      <div ref={pinRef} className="lg:h-screen lg:flex lg:items-center lg:overflow-x-hidden">
        <div className="w-full pb-24 md:pb-32 lg:pb-0">
        <div className="overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          ref={trackRef}
          className="markets-track flex gap-6 px-6 md:px-12 lg:px-24 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {MARKETS.map((market) => (
            <motion.div
              key={market.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="market-card snap-start group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] overflow-hidden card-border bg-white/[0.02] cursor-pointer"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={market.image}
                  alt={market.name}
                  fill
                  sizes="(max-width: 768px) 300px, 360px"
                  className="object-cover opacity-25 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="mb-auto flex justify-between items-start pt-4">
                  <span className="font-body text-[11px] uppercase tracking-[0.2em] text-white/30">
                    {market.subtitle}
                  </span>
                  <span className="font-heading text-2xl text-lime/80">{market.count}</span>
                </div>

                <div>
                  <h3 className="font-heading text-4xl uppercase tracking-tight text-white mb-3 group-hover:text-lime transition-colors duration-500">
                    {market.name}
                  </h3>
                  <p className="font-body text-sm text-white/40 leading-relaxed mb-6">{market.desc}</p>

                  <div className="flex items-center gap-2 text-lime/60 group-hover:text-lime transition-colors duration-300">
                    <span className="font-heading text-[11px] uppercase tracking-widest">{m.tradeNow}</span>
                    <span className="transform group-hover:translate-x-2 transition-transform duration-300">→</span>
                  </div>
                </div>
              </div>

              {/* Bottom lime accent */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-lime transition-all duration-500 ease-out" />
            </motion.div>
          ))}
        </div>
        </div>
        </div>
      </div>
    </section>
  )
}
