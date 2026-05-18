'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()

      // ── 0: grid lines fan out ──────────────────────
      tl.from('.ld-grid-h', {
        scaleX: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        transformOrigin: 'left center',
      }, 0)
      tl.from('.ld-grid-v', {
        scaleY: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        transformOrigin: 'center top',
      }, 0.05)

      // ── 1: logo clip-path reveal ───────────────────
      tl.from('.ld-logo', {
        clipPath: 'inset(100% 0 0 0)',
        duration: 0.9,
        ease: 'power4.out',
      }, 0.3)

      // ── 2: wordmark letter stagger ─────────────────
      tl.from('.ld-letter', {
        yPercent: 110,
        stagger: 0.06,
        duration: 0.7,
        ease: 'power3.out',
      }, 0.55)

      // ── 3: tagline fade ────────────────────────────
      tl.from('.ld-tagline', {
        opacity: 0,
        y: 12,
        duration: 0.6,
        ease: 'power3.out',
      }, 0.9)

      // ── 4: counter + bar ───────────────────────────
      const obj = { val: 0 }
      tl.to(obj, {
        val: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate() {
          const n = Math.round(obj.val)
          const el = document.querySelector('.ld-count')
          if (el) el.textContent = String(n).padStart(3, '0')
          if (progressBarRef.current) {
            progressBarRef.current.style.width = `${n}%`
          }
        },
      }, 0.8)

      // ── 5: hold briefly then exit ─────────────────
      tl.add(() => {}, '+=0.25')

      // Exit: top half slides UP, bottom half slides DOWN
      tl.to('.ld-top', {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
      })
      tl.to('.ld-bottom', {
        yPercent: 100,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete() {
          document.body.style.overflow = ''
          setGone(true)
        },
      }, '<')

    }, loaderRef)

    return () => {
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [])

  if (gone) return null

  return (
    <div ref={loaderRef} className="fixed inset-0 z-[200] pointer-events-none">

      {/* ── Top panel ────────────────────────────── */}
      <div className="ld-top absolute inset-x-0 top-0 h-1/2 bg-navy overflow-hidden flex flex-col items-center justify-end pb-0">

        {/* Decorative grid — horizontal lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[15, 30, 45, 60, 75, 90].map((t) => (
            <div
              key={t}
              className="ld-grid-h absolute left-0 right-0 h-px bg-white/[0.04]"
              style={{ top: `${t}%` }}
            />
          ))}
          {[12, 25, 38, 50, 62, 75, 88].map((l) => (
            <div
              key={l}
              className="ld-grid-v absolute top-0 bottom-0 w-px bg-white/[0.04]"
              style={{ left: `${l}%` }}
            />
          ))}
        </div>

        {/* Corner tag */}
        <div className="absolute top-6 left-8 font-body text-[10px] uppercase tracking-[0.3em] text-white/20">
          Est. Dubai 2024
        </div>
        <div className="absolute top-6 right-8 font-body text-[10px] uppercase tracking-[0.3em] text-white/20">
          finvibe.com
        </div>

        {/* Logo + wordmark — centred on the fold line */}
        <div className="flex flex-col items-center pb-10">

          {/* Key icon */}
          <div className="ld-logo mb-5" style={{ clipPath: 'inset(0% 0 0 0)' }}>
            <div className="w-16 h-16 rounded-full border-2 border-lime flex items-center justify-center glow-lime-sm">
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-lime" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
              </svg>
            </div>
          </div>

          {/* Wordmark */}
          <div className="flex items-baseline gap-0 overflow-hidden">
            {'FINVIBE'.split('').map((ch, i) => (
              <span
                key={i}
                className="ld-letter inline-block font-heading text-[clamp(2.8rem,6vw,5rem)] tracking-[0.12em] uppercase"
                style={{ color: i >= 3 ? '#ceff00' : 'white' }}
              >
                {ch}
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Fold-line separator — lime bar */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 z-10 h-[2px] bg-lime/30" />

      {/* ── Bottom panel ─────────────────────────── */}
      <div className="ld-bottom absolute inset-x-0 bottom-0 h-1/2 bg-navy overflow-hidden flex flex-col items-center justify-start pt-10">

        {/* Decorative grid continued */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[10, 25, 40, 55, 70, 85].map((t) => (
            <div
              key={t}
              className="ld-grid-h absolute left-0 right-0 h-px bg-white/[0.04]"
              style={{ top: `${t}%` }}
            />
          ))}
          {[12, 25, 38, 50, 62, 75, 88].map((l) => (
            <div
              key={l}
              className="ld-grid-v absolute top-0 bottom-0 w-px bg-white/[0.04]"
              style={{ left: `${l}%` }}
            />
          ))}
        </div>

        {/* Tagline */}
        <p className="ld-tagline font-body text-[11px] uppercase tracking-[0.35em] text-white/35 mb-8">
          Unlocking Strategic Growth
        </p>

        {/* Progress bar */}
        <div className="w-[280px] md:w-[380px] h-px bg-white/10 relative mb-4">
          <div
            ref={progressBarRef}
            className="absolute left-0 top-0 h-full bg-lime transition-none"
            style={{ width: '0%' }}
          />
        </div>

        {/* Counter */}
        <div className="flex items-baseline gap-1">
          <span className="ld-count font-heading text-[clamp(4rem,8vw,7rem)] leading-none text-white/[0.08] tabular-nums">
            000
          </span>
          <span className="font-heading text-2xl text-lime/40">%</span>
        </div>

        {/* Bottom corner */}
        <div className="absolute bottom-6 left-8 font-body text-[10px] uppercase tracking-[0.3em] text-white/15">
          Premium Growth Platform
        </div>
        <div className="absolute bottom-6 right-8 font-body text-[10px] uppercase tracking-[0.3em] text-lime/25">
          Loading...
        </div>

      </div>
    </div>
  )
}
