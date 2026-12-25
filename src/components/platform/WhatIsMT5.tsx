'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { setupSection } from '@/lib/section-setup'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

const wi = t.platform.whatIsMT5

export default function WhatIsMT5() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => setupSection(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { x: '-120%', opacity: 0 },
        {
          x: '0%',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 25%',
            scrub: 1,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }), [])

  return (
    <section
      ref={sectionRef}
      id="what-is-mt5"
      className="relative bg-navy py-28 md:py-40"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* Left - image slides in from left on scroll */}
          <div className="overflow-hidden">
            <div ref={imageRef} className="relative w-full aspect-square max-w-[560px] mx-auto lg:mx-0">
              <Image
                src="/images/freepik-img1-made-of-metal-with-3d-round-rod-realistic-shi-44187.webp"
                alt="MetaTrader 5 Platform"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain"
                preload
              />
            </div>
          </div>

          {/* Right - static text content */}
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70 mb-6">
              {wi.eyebrow}
            </p>

            <h2>
              {wi.headingLines.map(({ line, accent }) => (
                <div key={line}>
                  {line.split(' ').map(w => (
                    <span
                      key={w}
                      className={`inline-block mr-[0.25em] font-heading text-[clamp(2.4rem,4.5vw,4.8rem)] leading-[0.9] tracking-tight uppercase ${
                        accent ? 'text-lime' : 'text-white'
                      }`}
                    >
                      {w}
                    </span>
                  ))}
                </div>
              ))}
            </h2>

            <div className="mt-8 mb-8 w-16 h-0.5 bg-lime" />

            <p className="font-body text-white/60 text-base leading-relaxed mb-4">
              {wi.desc1}
            </p>
            <p className="font-body text-white/50 text-sm leading-relaxed">
              {wi.desc2}
            </p>
            <p className="font-body text-white/50 text-sm leading-relaxed mt-4">
              {wi.desc3}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {wi.assets.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 rounded-2xl px-4 py-5
                    bg-white/[0.04] backdrop-blur-md
                    border border-white/[0.08]
                    hover:border-lime/30 transition-all duration-300 cursor-default"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-heading text-[10px] uppercase tracking-wider text-white/60 text-center leading-tight">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
