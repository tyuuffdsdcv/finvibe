'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MARKETS = [
  {
    id: 'commodities',
    name: 'COMMODITIES',
    subtitle: 'Raw Materials',
    count: '20+',
    desc: 'Invest in the most traded commodities like crude oil and natural gas and explore high-growth opportunities linked to global demand.',
    image: '/images/COMMODITIES.png',
    highlight: '#ceff00',
  },
  {
    id: 'forex',
    name: 'FOREX',
    subtitle: 'Currency Pairs',
    count: '60+',
    desc: 'This market never sleeps - and neither does your trading potential. Trade 60+ forex pairs anytime, anywhere with rapid order execution.',
    image: '/images/FOREX.png',
    highlight: '#ceff00',
  },
  {
    id: 'metals',
    name: 'METALS',
    subtitle: 'Precious & Industrial',
    count: '8+',
    desc: 'Looking for safe-haven opportunities? Join our platform and see how fast-moving metals like gold and silver help offset market risks.',
    image: '/images/METALS.png',
    highlight: '#ceff00',
  },
  {
    id: 'indices',
    name: 'INDICES',
    subtitle: 'Global Indices',
    count: '15+',
    desc: 'Master your trading moves with major indices like the Dow Jones, NASDAQ, and S&P 500, and unlock a powerful path toward success.',
    image: '/images/INDICES.png',
    highlight: '#ceff00',
  },
  {
    id: 'shares',
    name: 'SHARES',
    subtitle: 'Global Equities',
    count: '200+',
    desc: 'The world\'s top companies are now just a click away. Trade Tesla, Netflix, Apple, and more with competitive spreads and commissions.',
    image: '/images/SHARES.png',
    highlight: '#ceff00',
  },
]

export default function Markets() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
            once: true,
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

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="markets" className="relative bg-navy">
      {/* Section header */}
      <div className="markets-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="markets-heading">
              {["TAKE YOUR PORTFOLIO", 'TO THE NEXT LEVEL!!'].map((line) => (
                <div key={line} className="clip-line overflow-hidden">
                  <span className="markets-heading-word block font-heading text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.92] tracking-tight uppercase text-white">
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="max-w-xs text-white/40 font-body text-sm leading-relaxed">
            Kickstart your financial freedom with a broker offering a wide range of financial instruments, including stocks, commodities, metals, indices & more.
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
          {MARKETS.map((m) => (
            <motion.div
              key={m.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
              className="market-card snap-start group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] overflow-hidden card-border bg-white/[0.02] cursor-pointer"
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
            className="market-card snap-start group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] border border-lime/20 bg-lime/5 hover:bg-lime/10 transition-colors duration-500 cursor-pointer flex flex-col items-center justify-center p-8"
          >
            <div className="w-16 h-16 rounded-full border border-lime/30 flex items-center justify-center mb-6 group-hover:border-lime/60 transition-all duration-300">
              <span className="text-lime text-2xl">→</span>
            </div>
            <h3 className="font-heading text-2xl uppercase text-white text-center mb-4">
              View All Markets
            </h3>
            <p className="font-body text-sm text-white/40 text-center leading-relaxed">
              Stocks, commodities, metals, indices & more. One powerful platform.
            </p>
          </motion.div>
        </div>
        </div>
        </div>
      </div>
    </section>
  )
}
