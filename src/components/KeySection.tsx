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

          {/* CTA */}
          <div className="key-body">
            <motion.a
              href="/platform"
              whileHover={{ x: 6 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-3 border border-lime/40 text-lime font-heading text-[11px] uppercase tracking-widest px-6 py-3 hover:bg-lime hover:text-navy transition-colors duration-300"
            >
              View MT5 Features
              <span className="w-6 h-px bg-current" />
              →
            </motion.a>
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
