'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TAGLINES = [
  'EXPERIENCE', 'MAGICAL', 'TRADING', 'WITH MT5',
]

export default function KeySection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Big tagline word reveal (same toggleActions as About)
      gsap.from('.key-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.key-tagline',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

// Glow breathe
      gsap.to('.key-glow-core', {
        scale: 1.4,
        opacity: 0.9,
        duration: 2.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      // Slow rotation of the ring decoration
      gsap.to('.key-ring', {
        rotation: 360,
        duration: 28,
        ease: 'none',
        repeat: -1,
        transformOrigin: '50% 50%',
      })

      // Scroll: image drifts up
      gsap.to('.key-img-inner', {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Body elements scrub in
      gsap.utils.toArray<HTMLElement>('.key-body').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 60%',
              scrub: 1,
            },
          }
        )
      })

      // Right panel: dot → full size scrub
      gsap.fromTo(
        '.key-img-wrap',
        { scale: 0.04, opacity: 0, borderRadius: '50%' },
        {
          scale: 1,
          opacity: 1,
          borderRadius: '0%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.key-img-wrap',
            start: 'top 90%',
            end: 'top 65%',
            scrub: 1.5,
          },
        }
      )

      // Side lines draw in
      gsap.from('.key-side-line', {
        scaleY: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        transformOrigin: 'top',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden">

      {/* Top border line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="origin-left h-px w-full bg-white/[0.06]"
      />

      {/* Grid backdrop */}
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />

      {/* ── Main layout: text left, image right ── */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-0 items-center min-h-[90vh]">

        {/* ── Left: text ── */}
        <div className="py-20 lg:py-0 flex flex-col justify-center pr-0 lg:pr-16 xl:pr-24">

          {/* MT5 logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/mt5.png"
              alt="MT5"
              className="h-16 w-auto select-none pointer-events-none"
            />
          </motion.div>

          {/* Tagline */}
          <div className="key-tagline mb-10">
            {TAGLINES.map((word, i) => (
              <div key={i} className="overflow-hidden inline-block mr-[0.3em] last:mr-0">
                <span
                  className={`key-word inline-block font-heading leading-[0.92] tracking-tight uppercase
                    text-[clamp(2.6rem,5vw,5.5rem)]
                    ${i === TAGLINES.length - 1 ? 'text-lime' : 'text-white'}`}
                >
                  {word}
                </span>
              </div>
            ))}
          </div>

          {/* Body copy */}
          <p className="key-body font-body text-white/45 text-base leading-relaxed max-w-md mb-10">
            Trade on desktop and mobile with 80+ indicators and real-time analytics. Access
            transparent market depth, multiple markets from one platform, and execute instantly
            with one-click orders. You also get customizable charts to match your personal
            trading style every day.
          </p>

          {/* MT5 Download buttons */}
          <div className="key-body mt-6 flex flex-wrap gap-3">
            {/* Mac OS */}
            <a
              href="https://download.terminal.free/cdn/mobile/mt5/ios?server=FinVibes-Trade"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[11px] uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Mac OS
            </a>
            {/* Android */}
            <a
              href="https://download.terminal.free/cdn/mobile/mt5/android?server=FinVibes-Trade"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[11px] uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.523 15.341a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zm-11.046 0a.92.92 0 01-.92-.92V9.26a.92.92 0 011.84 0v5.161a.92.92 0 01-.92.92zM8.343 5.038l-.963-1.668a.2.2 0 00-.274-.073.2.2 0 00-.073.274l.976 1.692A5.99 5.99 0 0012 4.44c1.44 0 2.754.508 3.791 1.35l.976-1.693a.2.2 0 00-.073-.273.2.2 0 00-.274.073l-.963 1.668A5.96 5.96 0 0012 4.44a5.96 5.96 0 00-3.657 1.198zM9.6 7.32a.48.48 0 110-.96.48.48 0 010 .96zm4.8 0a.48.48 0 110-.96.48.48 0 010 .96zM6.48 8.16h11.04v8.64a.96.96 0 01-.96.96H7.44a.96.96 0 01-.96-.96V8.16z"/>
              </svg>
              Android
            </a>
            {/* Windows Desktop */}
            <a
              href="https://download.terminal.free/cdn/web/fin.vibes.capital/mt5/finvibes5setup.exe"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-white/15 text-white/50 hover:border-lime hover:text-lime font-heading text-[11px] uppercase tracking-widest px-5 py-2.5 transition-all duration-300"
            >
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/>
              </svg>
              Windows
            </a>
          </div>

        </div>

        {/* ── Right: image ── */}
        <div className="key-img-wrap relative flex items-center justify-center h-[550px] lg:h-full min-h-[500px]">

          {/* Vertical side accent lines */}
          <div className="key-side-line absolute left-0 top-0 w-px h-full bg-white/[0.04] origin-top" />

          {/* Deep ambient glow layers */}
          <div className="key-glow-core absolute w-[380px] h-[380px] rounded-full bg-lime/[0.09] blur-[90px]" />
          <div className="absolute w-[280px] h-[280px] rounded-full bg-lime/[0.06] blur-[50px]" />

          {/* Rotating dashed ring */}
          <div className="key-ring absolute w-[460px] h-[460px] rounded-full border border-dashed border-lime/[0.08]" />
          <div
            className="absolute w-[400px] h-[400px] rounded-full border border-lime/[0.05]"
            style={{ borderStyle: 'dotted' }}
          />

          {/* The image itself - masked to fade white edges */}
          <div
            className="key-img-inner relative z-10 w-[340px] md:w-[440px] lg:w-[500px] xl:w-[560px]"
            style={{
              maskImage:
                'radial-gradient(ellipse 70% 68% at 50% 56%, black 25%, rgba(0,0,0,0.7) 50%, transparent 72%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 68% at 50% 56%, black 25%, rgba(0,0,0,0.7) 50%, transparent 72%)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/aa.png"
              alt="FinVibe - The Key to Strategic Growth"
              className="w-full h-auto select-none pointer-events-none"
            />
          </div>

          {/* Floating quote badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            viewport={{ once: true }}
            className="absolute bottom-8 right-0 md:right-4 max-w-[200px] bg-navy/70 border border-lime/15 p-5 backdrop-blur-md"
          >
            <p className="font-body text-xs text-white/50 leading-relaxed italic">
              &ldquo;The key that unlocks strategic financial growth.&rdquo;
            </p>
          </motion.div>

          {/* Top-right label */}
          <div className="absolute top-8 right-0 font-body text-[10px] uppercase tracking-[0.35em] text-white/15 text-right leading-relaxed">
            Fin<span className="text-lime/40">Vibe</span><br />
            2024
          </div>

        </div>
      </div>

      {/* Bottom border */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="origin-right h-px w-full bg-white/[0.06]"
      />

    </section>
  )
}
