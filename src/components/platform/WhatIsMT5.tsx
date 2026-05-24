'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function WhatIsMT5() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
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
  }, [])

  return (
    <section
      ref={sectionRef}
      id="what-is-mt5"
      className="relative bg-white py-28 md:py-40"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-center">

          {/* Left — image slides in from left on scroll */}
          <div className="overflow-hidden">
            <div ref={imageRef} className="relative w-full aspect-square max-w-[560px] mx-auto lg:mx-0">
              <Image
                src="/images/freepik__img1-made-of-metal-with-3d-round-rod-realistic-shi__44187.png"
                alt="MetaTrader 5 Platform"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Right — static text content */}
          <div>
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-green-600 mb-6">
              The Platform
            </p>

            {[
              { line: 'WHAT IS', dark: true },
              { line: 'METATRADER', dark: true },
              { line: '5?', dark: false },
            ].map(({ line, dark }) => (
              <div key={line}>
                {line.split(' ').map(w => (
                  <span
                    key={w}
                    className={`inline-block mr-[0.25em] font-heading text-[clamp(2.4rem,4.5vw,4.8rem)] leading-[0.9] tracking-tight uppercase ${
                      dark ? 'text-gray-900' : 'text-green-500'
                    }`}
                  >
                    {w}
                  </span>
                ))}
              </div>
            ))}

            <div className="mt-8 mb-8 w-16 h-0.5 bg-green-500" />

            <p className="font-body text-gray-600 text-base leading-relaxed mb-4">
              MetaTrader 5 (MT5) is a multi-asset trading platform developed by MetaQuotes Software — the upgraded
              successor to MT4, designed for trading Forex, Stocks, Commodities, and Cryptocurrencies from a single
              interface.
            </p>
            <p className="font-body text-gray-500 text-sm leading-relaxed">
              Whether you are a beginner or professional trader, MT5 provides the tools you need for technical
              analysis, automated trading, and portfolio management.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { icon: '💱', label: 'Forex (Currencies)' },
                { icon: '🥇', label: 'Commodities' },
                { icon: '📈', label: 'Stocks & Indices' },
                { icon: '₿', label: 'Cryptocurrencies' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col items-center gap-2 rounded-2xl px-4 py-5
                    bg-white/60 backdrop-blur-md
                    border border-white/80
                    shadow-[0_4px_24px_rgba(0,0,0,0.07),inset_0_1px_0_rgba(255,255,255,0.9)]
                    hover:shadow-[0_8px_32px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.9)]
                    hover:border-green-200 transition-shadow duration-300 cursor-default"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-heading text-[10px] uppercase tracking-wider text-gray-600 text-center leading-tight">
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
