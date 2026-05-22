'use client'
import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = ['UNLOCK', 'STRATEGIC', 'GROWTH']

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onLoaderExit = () => setVisible(true)
    window.addEventListener('loader:exit', onLoaderExit)
    // fallback: if loader already exited or isn't present
    const t = setTimeout(() => setVisible(true), 2000)
    return () => {
      window.removeEventListener('loader:exit', onLoaderExit)
      clearTimeout(t)
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 })

      // Headline lines reveal
      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, {
          yPercent: 110,
          duration: 1.1,
          ease: 'power4.out',
        }, i * 0.12)
      })

      // Subtitle + CTAs
      tl.from('.hero-sub', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out' }, 0.55)
      tl.from('.hero-cta', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.75)
      tl.from('.hero-badge', { opacity: 0, y: -16, duration: 0.8, ease: 'power3.out' }, 0.2)
      tl.from('.hero-scroll-hint', { opacity: 0, duration: 0.8, ease: 'power3.out' }, 1.1)
      tl.from('.hero-stats', { opacity: 0, y: 20, stagger: 0.15, duration: 0.8, ease: 'power3.out' }, 0.9)
      tl.from('.hero-chart', { opacity: 0, scale: 0.95, duration: 1, ease: 'power3.out' }, 0.6)

      // Parallax on scroll
      gsap.to('.hero-bg-video', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-headline', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy"
      style={{
        opacity: visible ? 1 : 0,
        filter: visible ? 'blur(0px)' : 'blur(16px)',
        transition: 'opacity 0.9s ease 0.2s, filter 0.9s ease 0.2s',
      }}
    >
      {/* Video background */}
      <div className="hero-bg-video absolute inset-0 scale-110">
        <video
          className="w-full h-full object-cover opacity-[0.14]"
          src="/images/trading.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

      {/* Layered overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-navy/55 to-navy" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-transparent to-navy/50" />
      <div className="absolute inset-0 bg-grid" />

      {/* Ambient blobs */}
      <div className="absolute -top-32 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.04] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full bg-lime/[0.03] blur-[80px] pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 h-full flex flex-col max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Top badges */}
        <div className="hero-badge flex justify-between items-start pt-32 md:pt-36">
          <div className="flex items-center gap-2 border border-lime/30 rounded-full px-4 py-1.5 text-[11px] text-lime font-body uppercase tracking-[0.2em] backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            Live Markets · Dubai 2024
          </div>
          <div className="hidden md:block text-[11px] text-white/30 font-body uppercase tracking-[0.3em]">
            finvibe.com
          </div>
        </div>

        {/* Main grid */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-16 2xl:gap-20 items-center">

            {/* ── Left ── */}
            <div>
              <div className="hero-headline space-y-0">
                {HEADLINE.map((word, i) => (
                  <div key={word} className="clip-line leading-none overflow-hidden">
                    <span
                      ref={(el) => { lineRefs.current[i] = el }}
                      className={`block font-heading leading-[0.9] tracking-tight uppercase
                        text-[clamp(2.8rem,4.8vw,5.5rem)]
                        2xl:text-[clamp(2.8rem,4.2vw,5.5rem)]
                        ${i === 2 ? 'text-lime' : 'text-white'}`}
                    >
                      {word}
                    </span>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                className="origin-left mt-8 w-20 h-0.5 bg-lime"
              />

              <p className="hero-sub mt-6 text-white/50 text-base md:text-lg font-body leading-relaxed max-w-md">
                Not just a brokerage. A premium growth ecosystem built for modern investors who
                value strategy, insights, and results.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#markets"
                  className="hero-cta group flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-colors duration-300"
                >
                  Start Trading
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
                <a
                  href="#markets"
                  className="hero-cta group flex items-center gap-3 border border-white/20 text-white font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:border-lime/40 hover:text-lime transition-all duration-300"
                >
                  Explore Markets
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>

            {/* ── Right ── */}
            <div className="hidden lg:flex flex-col items-center justify-center relative min-h-[420px]">
              {/* Chart bars image */}
              <div className="hero-chart relative w-full max-w-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/bars.png"
                  alt="Trading chart"
                  className="w-full h-auto opacity-40 mix-blend-screen"
                />

                {/* Glow behind chart */}
                <div className="absolute inset-0 bg-lime/5 blur-3xl rounded-full" />
              </div>

              {/* Floating stat cards */}
              <div className="hero-stats absolute top-4 right-0">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="bg-navy/80 border border-lime/20 rounded-2xl px-5 py-4 backdrop-blur-lg shadow-xl"
                >
                  <div className="text-[11px] text-white/40 font-body uppercase tracking-widest mb-1">EUR / USD</div>
                  <div className="text-3xl font-heading text-lime leading-none">+2.4%</div>
                  <div className="text-[11px] text-white/40 font-body mt-1">Today</div>
                </motion.div>
              </div>

              <div className="hero-stats absolute bottom-8 left-0">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="bg-navy/80 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-lg shadow-xl"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] text-white/40 font-body uppercase tracking-widest">Live Traders</span>
                  </div>
                  <div className="text-3xl font-heading text-white leading-none">1,247</div>
                </motion.div>
              </div>

              <div className="hero-stats absolute top-1/2 -right-4 -translate-y-1/2">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  className="bg-lime/10 border border-lime/20 rounded-2xl px-4 py-3 backdrop-blur-lg"
                >
                  <div className="text-[11px] text-lime/70 font-body uppercase tracking-widest mb-0.5">XAU/USD</div>
                  <div className="text-xl font-heading text-lime">$2,345</div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="hero-scroll-hint flex items-center justify-between pb-8 text-[11px] uppercase tracking-widest font-body text-white/25">
          <span>Trade smarter. Grow confidently.</span>
          <div className="flex items-center gap-3">
            <span>Scroll</span>
            <span className="w-px h-8 bg-white/15" />
            <span>↓</span>
          </div>
        </div>
      </div>
    </section>
  )
}
