'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Grainient from './Grainient'

gsap.registerPlugin(ScrollTrigger)

function IconRegister() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-navy">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  )
}

function IconFund() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-navy">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  )
}

function IconTrade() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-navy">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
      <polyline points="16 7 22 7 22 13"/>
    </svg>
  )
}

const STEPS = [
  {
    Icon: IconRegister,
    title: 'Register',
    desc: 'Open an account with a secure broker and download the MT5 platform.',
  },
  {
    Icon: IconFund,
    title: 'Fund',
    desc: 'Deposit funds using multiple secure payment methods.',
  },
  {
    Icon: IconTrade,
    title: 'Trade',
    desc: 'Analyze charts, place trades, or copy professional traders.',
  },
]

// Circle diameter in px (w-52 = 208px), so center is at 104px from top of each step column
const CIRCLE_PX = 208

export default function GetStarted() {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const sparkRef    = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const sparkRefV   = useRef<HTMLDivElement>(null)
  const trackRefV   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header word reveal
      gsap.from('.gs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.gs-header',
          start: 'top 80%',
          toggleActions: 'restart none restart none',
        },
      })

      // Horizontal spark (desktop)
      const spark = sparkRef.current
      if (spark) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
        tl.fromTo(
          spark,
          { left: 0, opacity: 0 },
          {
            left: '100%',
            duration: 1.4,
            ease: 'power1.inOut',
            opacity: 1,
          }
        )
      }

      // Vertical spark (mobile)
      const sparkV = sparkRefV.current
      if (sparkV) {
        const tlV = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
        tlV.fromTo(
          sparkV,
          { top: 0, opacity: 0 },
          {
            top: '100%',
            duration: 1.4,
            ease: 'power1.inOut',
            opacity: 1,
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="get-started" className="relative py-28 md:py-40 overflow-hidden">

      {/* Grainient background */}
      <div className="absolute inset-0 z-0">
        <Grainient
          color1="#ffffff"
          color2="#ceff00"
          color3="#eef0f8"
          timeSpeed={0.18}
          colorBalance={0.3}
          warpStrength={0.6}
          warpFrequency={4}
          warpSpeed={1.5}
          warpAmplitude={70}
          blendAngle={15}
          blendSoftness={0.12}
          rotationAmount={300}
          noiseScale={1.8}
          grainAmount={0.055}
          grainScale={2.5}
          grainAnimated={false}
          contrast={1.15}
          gamma={1.1}
          saturation={0.45}
          centerX={0}
          centerY={0}
          zoom={1.0}
        />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="gs-header text-center mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-navy/70 mb-6">Quick Start</p>
          <div>
            {['START TRADING', 'IN 3 STEPS'].map(line => (
              <div key={line} className="overflow-hidden">
                {line.split(' ').map(w => (
                  <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="gs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-navy">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="gs-steps relative flex flex-col md:flex-row items-center md:items-start justify-center gap-16 md:gap-0">

          {/*
            Electrical track — desktop only.
            Spans from center of circle 1 to center of circle 3.
            Each step is flex-1 (33.33%), circle is centered → centers at 16.67%, 50%, 83.33%.
            We position the track from 16.67% to 83.33% at the circle center height.
          */}
          <div
            ref={trackRef}
            className="hidden md:block absolute z-0 pointer-events-none overflow-visible"
            style={{
              top: CIRCLE_PX / 2 - 1,
              left: '16.67%',
              right: '16.67%',
              height: 2,
            }}
          >
            {/* Static dashed track */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,13,56,0.35) 0px, rgba(0,13,56,0.35) 5px, transparent 5px, transparent 10px)',
              }}
            />

            {/* Glowing spark — animated by GSAP */}
            <div
              ref={sparkRef}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{
                width: 48,
                height: 6,
                borderRadius: 9999,
                background: 'radial-gradient(ellipse at center, #000d38 0%, rgba(0,13,56,0.6) 50%, transparent 100%)',
                boxShadow: '0 0 12px 4px rgba(0,13,56,0.35), 0 0 24px 8px rgba(0,13,56,0.15)',
                filter: 'blur(1px)',
              }}
            />
          </div>

          {/*
            Electrical track — mobile only, vertical.
            Runs from center of circle 1 to center of circle 3.
            bottom offset = CIRCLE_PX/2 + approx description block height (~70 px).
          */}
          <div
            ref={trackRefV}
            className="md:hidden absolute z-0 pointer-events-none overflow-visible"
            style={{
              top:  CIRCLE_PX / 2 - 1,
              bottom: CIRCLE_PX / 2 + 70,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 2,
            }}
          >
            {/* Static dashed track */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'repeating-linear-gradient(180deg, rgba(0,13,56,0.35) 0px, rgba(0,13,56,0.35) 5px, transparent 5px, transparent 10px)',
              }}
            />

            {/* Glowing spark — animated by GSAP */}
            <div
              ref={sparkRefV}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{
                width: 6,
                height: 48,
                borderRadius: 9999,
                background: 'radial-gradient(ellipse at center, #000d38 0%, rgba(0,13,56,0.6) 50%, transparent 100%)',
                boxShadow: '0 0 12px 4px rgba(0,13,56,0.35), 0 0 24px 8px rgba(0,13,56,0.15)',
                filter: 'blur(1px)',
              }}
            />
          </div>

          {STEPS.map((step, i) => (
            <div key={step.title} className="relative z-10 flex flex-col items-center text-center md:flex-1">

              {/* Circle */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                className="group relative w-52 h-52 rounded-full border border-navy/30 bg-white/95 flex flex-col items-center justify-center shadow-lg hover:border-navy/60 hover:shadow-xl transition-all duration-300"
              >
                {/* Spinning dashed ring */}
                <div
                  className="absolute inset-[-10px] rounded-full border border-dashed border-navy/25 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: `${9 + i * 3}s` }}
                />
                <span className="mb-3"><step.Icon /></span>
                <h3 className="font-heading text-base uppercase tracking-tight text-navy group-hover:text-navy/60 transition-colors duration-300">
                  {step.title}
                </h3>
              </motion.div>

              {/* Description */}
              <p className="font-body text-sm font-bold text-navy leading-relaxed mt-6 max-w-[160px] relative z-10 px-2">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
