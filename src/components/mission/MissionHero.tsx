'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagicRings from './MagicRings'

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
  const progress = (visibleCount / MISSION_TEXT.length) * 100

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[680px] overflow-hidden bg-navy flex items-center justify-center"
    >
      {/* MagicRings — full-section background */}
      <div className="absolute inset-0 pointer-events-none">
        <MagicRings
          color="#ceff00"
          colorTwo="#00ffcc"
          ringCount={5}
          speed={0.7}
          attenuation={9}
          lineThickness={2}
          baseRadius={0.3}
          radiusStep={0.12}
          scaleRate={0.12}
          opacity={0.85}
          noiseAmount={0.04}
          ringGap={1.6}
          fadeIn={0.7}
          fadeOut={0.5}
          followMouse={false}
          parallax={0}
        />
      </div>

      {/* Centered content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6 px-6 max-w-3xl w-full">

        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />
          <span className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-lime/70">
            Our Mission
          </span>
        </div>

        <h1 className="font-heading text-[clamp(2.8rem,6vw,5.5rem)] font-black uppercase leading-[0.9] tracking-tight">
          <span className="block text-white">Empowering</span>
          <span className="block text-lime">Traders</span>
          <span className="block text-white/20">Worldwide</span>
        </h1>

        <div className="w-10 h-px bg-lime/30" />

        <p className="font-body text-base md:text-lg leading-relaxed text-white/25">
          <span className="text-white/80">{typed}</span>
          {!done && (
            <span
              className="inline-block w-[2px] h-[1em] bg-lime align-middle ml-0.5"
              style={{ animation: 'blink 0.8s step-end infinite' }}
            />
          )}
          <span>{remaining}</span>
        </p>

        <div className="flex items-center gap-3">
          <div className="w-32 h-px bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-lime rounded-full transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-body text-[11px] tabular-nums text-white/30">
            {Math.round(progress)}%
          </span>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </section>
  )
}
