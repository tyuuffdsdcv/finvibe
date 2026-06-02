'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GradientBlinds from './GradientBlinds'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = ['EXPERIENCE', 'NEXT-GEN', 'TRADING']

const BLINDS_COLORS = ['#0a0f1a', '#ceff00', '#0a3020', '#0a0f1a']

export default function PlatformHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      lineRefs.current.forEach((el, i) => {
        if (!el) return
        tl.from(el, { yPercent: 110, duration: 1.1, ease: 'power4.out' }, i * 0.12)
      })

      tl.from('.ph-divider', { scaleX: 0, duration: 0.8, ease: 'power3.inOut' }, 0.9)
      tl.from('.ph-sub', { opacity: 0, y: 24, duration: 0.9, ease: 'power3.out' }, 0.55)
      tl.from('.ph-cta', { opacity: 0, y: 20, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, 0.7)
      tl.from('.ph-terminal', { opacity: 0, x: 70, duration: 1.3, ease: 'power3.out' }, 0.4)

      gsap.to('.ph-bg-layer', {
        yPercent: 22,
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
    <section ref={containerRef} className="relative w-full h-screen min-h-[700px] overflow-hidden bg-navy">
      {/* Background */}
      <div className="ph-bg-layer absolute inset-0 scale-110">
        <div className="absolute inset-0 bg-grid" />
        <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
          <GradientBlinds
            gradientColors={BLINDS_COLORS}
            angle={35}
            noise={0.18}
            blindCount={20}
            blindMinWidth={50}
            spotlightRadius={0.65}
            spotlightSoftness={1.2}
            spotlightOpacity={0.7}
            mouseDampening={0.25}
            distortAmount={1.5}
            shineDirection="left"
            mixBlendMode="normal"
          />
        </div>
        <div className="absolute -top-24 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.05] blur-[130px] pointer-events-none" />
        <div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full bg-lime/[0.025] blur-[100px] pointer-events-none" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-navy/50 to-navy pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-transparent to-navy/50 pointer-events-none" />

      <div className="relative z-10 h-full flex flex-col max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Main grid */}
        <div className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-20 items-center">

            {/* Left */}
            <div>
              <div className="space-y-0">
                {HEADLINE.map((word, i) => (
                  <div key={word} className="clip-line overflow-hidden leading-none">
                    <span
                      ref={el => { lineRefs.current[i] = el }}
                      className={`block font-heading leading-[0.88] tracking-tight uppercase text-[clamp(3rem,5.2vw,6rem)] ${
                        i === 2 ? 'text-lime' : 'text-white'
                      }`}
                    >
                      {word}
                    </span>
                  </div>
                ))}
              </div>

              <div className="ph-divider origin-left mt-8 w-20 h-0.5 bg-lime" />

              <p className="ph-sub mt-6 text-white/60 font-body text-base md:text-lg leading-relaxed max-w-md">
                Multi-asset platform, advanced charting, and algorithmic trading - all in one powerful terminal.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#what-is-mt5"
                  className="ph-cta group flex items-center gap-3 bg-lime text-navy font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:bg-white transition-colors duration-300"
                >
                  Explore MT5
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
                <a
                  href="#core-services"
                  className="ph-cta group flex items-center gap-3 border border-white/30 text-white font-heading text-[11px] uppercase tracking-[0.2em] px-8 py-4 hover:border-lime/60 hover:text-lime transition-all duration-300"
                >
                  Core Features
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </div>

            {/* Right - Platform demo video */}
            <div className="ph-terminal hidden lg:flex flex-col relative">
              <div className="absolute -inset-6 bg-lime/[0.04] blur-3xl rounded-3xl pointer-events-none" />
              <div
                className="relative z-10 overflow-hidden"
                style={{
                  maskImage: 'radial-gradient(ellipse 88% 82% at 50% 50%, black 35%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 88% 82% at 50% 50%, black 35%, transparent 100%)',
                }}
              >
                <video
                  src="/platform-demo.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover mix-blend-screen"
                />
              </div>
            </div>

          </div>
        </div>


      </div>
    </section>
  )
}
