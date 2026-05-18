'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: 50000, suffix: '+', label: 'Active Traders', sub: 'Worldwide' },
  { value: 300, suffix: '+', label: 'Instruments', sub: 'Across 5 Classes' },
  { value: 2, suffix: 'B+', label: 'Monthly Volume', sub: 'USD Traded', prefix: '$' },
  { value: 1, suffix: 'ms', label: 'Execution Speed', sub: 'Ultra-Fast Fills' },
]

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Count-up animation
      const counters = gsap.utils.toArray<HTMLElement>('.stat-number')
      counters.forEach((el) => {
        const target = parseFloat(el.getAttribute('data-target') || '0')
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
          onUpdate() {
            const rounded = target % 1 === 0 ? Math.round(obj.val) : obj.val.toFixed(1)
            el.textContent = rounded.toString()
          },
        })
      })

      // Section lines animate in
      gsap.from(gsap.utils.toArray('.stat-line'), {
        scaleX: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })

      // Labels
      gsap.from('.stat-label', {
        opacity: 0,
        y: 16,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden">
      {/* Top separator */}
      <div className="stat-line origin-left h-px w-full bg-white/[0.06]" />

      {/* Ambient glow */}
      <div className="absolute inset-0 bg-lime/[0.015] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32">

        {/* Label row */}
        <div className="stat-label flex items-center gap-3 mb-16">
          <div className="w-6 h-px bg-lime" />
          <span className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
            By The Numbers
          </span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.04]">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="group bg-navy p-8 md:p-12 hover:bg-lime/[0.03] transition-colors duration-500"
            >
              <div className="mb-6 w-8 h-0.5 bg-lime/40 group-hover:bg-lime group-hover:w-12 transition-all duration-500" />

              <div className="flex items-baseline gap-1 mb-3">
                {s.prefix && (
                  <span className="font-heading text-2xl md:text-3xl text-lime">{s.prefix}</span>
                )}
                <span
                  className="stat-number font-heading text-[clamp(2.8rem,5vw,5.5rem)] leading-none text-white group-hover:text-lime transition-colors duration-500"
                  data-target={s.value}
                >
                  0
                </span>
                <span className="font-heading text-2xl md:text-3xl text-lime">{s.suffix}</span>
              </div>

              <div className="stat-label">
                <div className="font-heading text-sm uppercase tracking-wider text-white/70 mb-1">{s.label}</div>
                <div className="font-body text-xs text-white/30 uppercase tracking-widest">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="stat-line origin-left mt-0 w-full h-px bg-white/[0.06]" />

      </div>
    </section>
  )
}
