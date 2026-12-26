'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setupSection } from '@/lib/section-setup'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const cs = t.platform.coreServices

const IMAGES = [
  '/images/bull-with-arrow-pointing-right-1.webp',
  '/images/chatgpt-image-may-17-2026-07-41-25-pm.webp',
  '/images/freepik-img1-made-of-metal-with-3d-round-rod-polished-silv-44197.webp',
  '/images/freepik-img1-made-of-metal-with-3d-round-rod-realistic-shi-44187.webp',
  '/images/max-a-make-the-background-1-removebg-preview.webp',
  '/images/coinsssssss.webp',
]

// Seeded shuffle so SSR and client render the same order
const SHUFFLED_IMAGES = [2, 5, 0, 3, 1, 4].map(i => IMAGES[i])

const SERVICES = cs.services

export default function CoreServices() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.cs-header', start: 'top 80%' },
      })

      // Horizontal scroll pin (lg desktop only)
      // pinRef is h-screen on desktop so the pinned element always fills the
      // viewport exactly - no card cutoff on laptop-height screens.
      if (window.innerWidth >= 1024 && trackRef.current && pinRef.current) {
        const totalScroll = trackRef.current.scrollWidth - window.innerWidth

        gsap.to(trackRef.current, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: pinRef.current,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        const cards = gsap.utils.toArray<HTMLElement>('.cs-card', trackRef.current)
        gsap.from(cards, {
          opacity: 0,
          x: 60,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 80%',
          },
        })
      } else {
        // Mobile/tablet: native horizontal scroll (CSS handles it), just animate in
        gsap.from('.cs-card', {
          opacity: 0,
          y: 50,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cs-track',
            start: 'top 80%',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }), [])

  return (
    <section ref={sectionRef} id="core-services" className="relative bg-navy">
      {/* Header - scrolls normally, not part of the pin */}
      <div className="cs-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">{cs.eyebrow}</p>
            <h2>
              {cs.heading.map(line => (
                <div key={line} className="overflow-hidden">
                  {line.split(' ').map(w => (
                    <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                      <span className="cs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </h2>
          </div>
          <p className="max-w-xs text-white/55 font-body text-sm leading-relaxed">
            {cs.subtext}
          </p>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          viewport={{ once: true }}
          className="origin-left mt-10 w-full h-px bg-white/[0.08]"
        />
      </div>

      {/* Cards pin container - lg:h-screen fills the viewport exactly when pinned
          so cards are never clipped on shorter laptop screens.
          lg:overflow-x-hidden clips the GSAP translation.
          Mobile uses overflow-x-auto on the inner wrapper for native swipe. */}
      <div ref={pinRef} className="lg:h-screen lg:flex lg:items-center lg:overflow-x-hidden">
        <div className="w-full pb-24 md:pb-32 lg:pb-0">
          <div className="overflow-x-auto lg:overflow-x-visible snap-x snap-mandatory lg:snap-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              ref={trackRef}
              className="cs-track flex gap-6 px-6 md:px-12 lg:px-24 will-change-transform"
              style={{ width: 'max-content' }}
            >
              {SERVICES.map(s => (
                <motion.div
                  key={s.num}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                  className="cs-card snap-start group relative flex-shrink-0 w-[300px] md:w-[360px] h-[440px] overflow-hidden card-border bg-white/[0.02] cursor-pointer"
                >
                  {/* Background image */}
                  <Image
                    src={SHUFFLED_IMAGES[SERVICES.indexOf(s) % SHUFFLED_IMAGES.length]}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 300px, 360px"
                    className="object-cover opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-700 pointer-events-none select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/30 to-transparent pointer-events-none" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    {/* Top row */}
                    <div className="flex justify-between items-start pt-2">
                      <span className="font-body text-[11px] uppercase tracking-[0.2em] text-white/30">
                        {s.subtitle}
                      </span>
                      <span className="font-heading text-2xl text-lime/80">{s.num}</span>
                    </div>

                    {/* Bottom content */}
                    <div>
                      <h3 className="font-heading text-3xl uppercase tracking-tight text-white mb-3 group-hover:text-lime transition-colors duration-500">
                        {s.title}
                      </h3>
                      <p className="font-body text-sm text-white/40 leading-relaxed mb-6">{s.desc}</p>

                      <ul className="space-y-2 mb-6">
                        {s.features.map(f => (
                          <li key={f} className="flex items-center gap-2.5">
                            <span className="w-1 h-1 rounded-full bg-lime/50 flex-shrink-0" />
                            <span className="font-body text-xs text-white/40">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom lime accent */}
                  <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-0.5 bg-lime transition-all duration-500 ease-out" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
