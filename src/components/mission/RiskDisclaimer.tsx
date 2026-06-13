'use client'
import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const rd = t.riskDisclaimer

export default function RiskDisclaimer() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rd-box', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 85%' },
      })

      gsap.from('.rd-para', {
        y: 18,
        opacity: 0,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 80%' },
      })

      // Accent bar reveal
      gsap.from('.rd-accent', {
        scaleY: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rd-box', start: 'top 82%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy py-20 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-15" />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="rd-box relative border border-white/[0.07] p-8 md:p-12 overflow-hidden">

          {/* Left lime accent bar */}
          <div className="rd-accent origin-top absolute top-0 left-0 w-0.5 h-full"
            style={{ background: 'linear-gradient(to bottom, #ceff00 0%, rgba(206,255,0,0.15) 60%, transparent 100%)' }}
          />

          {/* Corner glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-lime/[0.03] blur-3xl rounded-full pointer-events-none" />

          {/* Label row */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-2 h-2 rounded-full bg-lime/40 mt-1.5 flex-shrink-0" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/45">
              {rd.title}
            </p>
          </div>

          {/* Paragraphs */}
          <div className="space-y-5">
            {rd.paragraphs.map((para, i) => (
              <p key={i} className="rd-para font-body text-white/28 text-sm leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
