'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const MISSION_TEXT =
  'Our mission is to empower traders with the tools, speed, and confidence they need to succeed in fast-moving financial markets by providing a secure, transparent, and high-performance trading environment. Through advanced technology, ultra-fast execution, and competitive conditions, we enable traders to focus on making smarter decisions and growing their capital without unnecessary barriers.'

export default function MissionHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleCount, setVisibleCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const proxy = { t: 0 }

    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        t: MISSION_TEXT.length,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${MISSION_TEXT.length * 4}`,
          pin: true,
          anticipatePin: 1,
          scrub: 0.6,
          onUpdate(self) {
            const count = Math.round(self.progress * MISSION_TEXT.length)
            setVisibleCount(count)
            if (self.progress >= 1) setDone(true)
          },
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const typed = MISSION_TEXT.slice(0, visibleCount)
  const remaining = MISSION_TEXT.slice(visibleCount)

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy flex flex-col items-center justify-center"
    >
      {/* Background watermark words */}
      <span className="absolute top-20 left-8 font-heading text-[clamp(6rem,18vw,16rem)] font-black uppercase leading-none tracking-tighter text-lime/5 select-none pointer-events-none">
        MISSION
      </span>
      <span className="absolute bottom-8 right-8 font-heading text-[clamp(6rem,18vw,16rem)] font-black uppercase leading-none tracking-tighter text-lime/5 select-none pointer-events-none">
        VISION
      </span>

      {/* Lime glow blobs */}
      <div className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full bg-lime/[0.07] blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] rounded-full bg-lime/[0.05] blur-[140px] pointer-events-none" />
      {/* Extra mid-screen accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-cyan-500/[0.03] blur-[120px] pointer-events-none" />
      {/* Orbital decoration */}
      <div className="absolute top-10 right-10 w-[220px] h-[220px] opacity-[0.10] pointer-events-none animate-spin-slow">
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
          <circle cx="110" cy="110" r="100" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="6 14" />
          <circle cx="110" cy="110" r="65"  stroke="#ceff00" strokeWidth="0.5" strokeDasharray="3 8"  />
          <circle cx="110" cy="10"  r="3"   fill="#ceff00" />
          <circle cx="210" cy="110" r="3"   fill="#ceff00" />
          <circle cx="110" cy="210" r="3"   fill="#ceff00" />
          <circle cx="10"  cy="110" r="3"   fill="#ceff00" />
        </svg>
      </div>
      <div className="absolute bottom-10 left-10 w-[220px] h-[220px] opacity-[0.10] pointer-events-none animate-spin-slow">
        <svg viewBox="0 0 220 220" fill="none" className="w-full h-full">
          <circle cx="110" cy="110" r="100" stroke="#ceff00" strokeWidth="0.6" strokeDasharray="6 14" />
          <circle cx="110" cy="110" r="65"  stroke="#ceff00" strokeWidth="0.5" strokeDasharray="3 8"  />
          <circle cx="110" cy="10"  r="3"   fill="#ceff00" />
          <circle cx="210" cy="110" r="3"   fill="#ceff00" />
          <circle cx="110" cy="210" r="3"   fill="#ceff00" />
          <circle cx="10"  cy="110" r="3"   fill="#ceff00" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start">


        {/* Typewriter text */}
        <p className="font-body text-xl md:text-2xl lg:text-3xl leading-relaxed text-white/55 max-w-full">
          <span className="text-white/90">{typed}</span>
          {/* blinking cursor */}
          {!done && (
            <span
              className="inline-block w-[2px] h-[1.1em] bg-lime align-middle ml-[1px]"
              style={{ animation: 'blink 0.8s step-end infinite' }}
            />
          )}
          <span className="text-white/10">{remaining}</span>
        </p>

        {/* Progress bar */}
        <div className="mt-12 w-full max-w-[780px] h-px bg-white/[0.07]">
          <div
            className="h-full bg-lime transition-none"
            style={{ width: `${(visibleCount / MISSION_TEXT.length) * 100}%` }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scanline {
          from { top: 0%; }
          to   { top: 100%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
