'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const REGIONS = [
  'United States',
  'United Arab Emirates',
  'India',
  'Canada',
  'Israel',
  'New Zealand',
  'Iran',
  'Russia',
  'Myanmar',
  'North Korea',
]

export default function RestrictedRegions() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rr-box', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rr-box', start: 'top 88%' },
      })

      gsap.from('.rr-chip', {
        scale: 0.88,
        opacity: 0,
        stagger: 0.05,
        duration: 0.7,
        ease: 'back.out(1.4)',
        scrollTrigger: { trigger: '.rr-chips', start: 'top 82%' },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy pb-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="rr-box relative border border-white/[0.06] p-8 md:p-12 overflow-hidden">

          {/* Top grey accent */}
          <div className="absolute top-0 left-0 w-0.5 h-full"
            style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.08), transparent)' }}
          />

          {/* Label */}
          <div className="flex items-start gap-4 mb-6">
            <div className="w-2 h-2 rounded-full bg-white/20 mt-1.5 flex-shrink-0" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-white/25">
              Restricted Regions
            </p>
          </div>

          <p className="font-body text-white/25 text-sm leading-relaxed mb-8">
            Fin Vibes Capital Limited does not provide services for residents of the following countries or regions:
          </p>

          {/* Country chips */}
          <div className="rr-chips flex flex-wrap gap-2 mb-10">
            {REGIONS.map((region) => (
              <div
                key={region}
                className="rr-chip border border-white/[0.07] bg-white/[0.02] px-4 py-2 rounded-sm"
              >
                <span className="font-body text-[11px] text-white/25 uppercase tracking-wide">
                  {region}
                </span>
              </div>
            ))}
          </div>

          {/* Legal footer text */}
          <div className="border-t border-white/[0.05] pt-8">
            <p className="font-body text-white/18 text-xs leading-relaxed">
              FIN VIBES CAPITAL LIMITED acknowledges the critical importance of applicable legal disclaimers.
              Accordingly, we abstain from directing our website and services towards individuals in regions where
              their use may contravene local laws or regulations. Users are solely responsible for ensuring compliance
              with applicable laws and regulations when accessing our website and services from their respective
              jurisdictions. Fin Vibes Capital Limited makes no warranty regarding the suitability of the information
              provided on our website for all jurisdictions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
