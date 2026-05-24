'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PLANS = [
  {
    name: 'Standard',
    deposit: '$100',
    depositLabel: 'Minimum Deposit',
    commission: '0°',
    leverage: 'up to 1:500',
    tradeSize: 'from 0.01',
    features: [],
    highlighted: false,
  },
  {
    name: 'Advance',
    deposit: '$1,000',
    depositLabel: 'Minimum Deposit',
    commission: '0°',
    leverage: 'up to 1:300',
    tradeSize: 'from 0.01',
    features: ['Ideal for high-volume traders', 'No dealing desk intervention'],
    highlighted: true,
  },
  {
    name: 'Ultimate',
    deposit: '$5,000+',
    depositLabel: 'Deposits Above',
    commission: null,
    leverage: null,
    tradeSize: null,
    features: ['Meta Trader 5 Platform', 'Phone Web Desk', 'Fund Your Avenue'],
    highlighted: false,
  },
]

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: stickyRef.current,
          anticipatePin: 1,
        },
      })

      // 1. Label line + eyebrow
      tl.from('.pc-label', { opacity: 0, y: 16, duration: 0.3 }, 0)
      tl.from('.pc-hero-img', { opacity: 0, scale: 0.85, y: 24, duration: 0.55 }, 0.15)

      // 2. Heading words sweep up
      tl.from('.pc-word', { yPercent: 110, stagger: 0.08, duration: 0.5 }, 0.2)

      // 3. Subtitle + divider
      tl.from('.pc-divider', { scaleX: 0, duration: 0.4 }, 0.6)
      tl.from('.pc-sub', { opacity: 0, y: 20, duration: 0.4 }, 0.7)

      // 4. Cards slide in one by one
      tl.from('.pc-card', { x: -60, opacity: 0, stagger: 0.2, duration: 0.45 }, 1.0)

      // 5. Card inner rows stagger in
      tl.from('.pc-row', { opacity: 0, y: 14, stagger: 0.06, duration: 0.3 }, 1.5)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden" style={{ height: '300vh' }}>
      <div ref={stickyRef} className="sticky top-0 h-screen flex items-center overflow-hidden">

        {/* Ambient glow */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-navy/[0.04] blur-[120px] pointer-events-none" />

        <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16">

          {/* Header */}
          <div className="mb-12 flex items-end gap-8 justify-between">
            <div className="flex-1">
              <p className="pc-label font-body text-[11px] uppercase tracking-[0.3em] text-navy/50 mb-5">
                Account Types
              </p>

              <div className="overflow-hidden mb-2">
                {['Choose', 'Your', 'Account', 'Type'].map((w) => (
                  <div key={w} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
                    <span className="block font-heading text-[clamp(2rem,4vw,4rem)] leading-[0.95] tracking-tight text-navy">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden mb-4">
                {['the', 'Power', 'is', 'in', 'Your', 'Hands!'].map((w, i) => (
                  <div key={`${w}-${i}`} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
                    <span className="pc-word block font-heading text-[clamp(2rem,4vw,4rem)] leading-[0.95] tracking-tight text-navy/50">
                      {w}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pc-divider origin-left w-full h-px bg-navy/[0.1] mb-4" />

              <p className="pc-sub font-body text-navy/50 text-sm md:text-base max-w-xl">
                From beginners to seasoned traders, we&apos;ve got you covered with account options
                that offer exciting opportunities for financial growth.
              </p>
            </div>

            {/* Brand logo accent */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/freepik__img1-made-of-metal-with-3d-round-rod-polished-silv__44197.png"
              alt=""
              aria-hidden="true"
              className="pc-hero-img hidden lg:block w-[160px] xl:w-[200px] shrink-0 select-none drop-shadow-xl"
            />
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`pc-card relative border flex flex-col p-7 md:p-8 ${
                  plan.highlighted
                    ? 'bg-navy border-navy shadow-2xl'
                    : 'bg-white border-navy/10'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-8">
                    <span className="bg-lime text-navy font-heading text-[10px] uppercase tracking-widest px-3 py-1">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Name */}
                <div className="pc-row mb-6">
                  <div className={`w-7 h-0.5 mb-3 ${plan.highlighted ? 'bg-lime' : 'bg-navy/20'}`} />
                  <h3 className={`font-heading text-xl md:text-2xl uppercase tracking-wide ${plan.highlighted ? 'text-white' : 'text-navy'}`}>
                    {plan.name}
                  </h3>
                </div>

                {/* Deposit */}
                <div className="pc-row mb-6">
                  <div className={`font-body text-[10px] uppercase tracking-widest mb-1 ${plan.highlighted ? 'text-white/40' : 'text-navy/35'}`}>
                    {plan.depositLabel}
                  </div>
                  <div className={`font-heading text-[clamp(1.8rem,3.5vw,2.6rem)] leading-none ${plan.highlighted ? 'text-lime' : 'text-navy'}`}>
                    {plan.deposit}
                  </div>
                </div>

                {/* Stats rows */}
                {(plan.commission || plan.leverage || plan.tradeSize) && (
                  <div className={`divide-y mb-6 ${plan.highlighted ? 'divide-white/[0.08]' : 'divide-navy/[0.07]'}`}>
                    {plan.commission && (
                      <div className="pc-row flex justify-between py-2.5">
                        <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-navy/45'}`}>Commission</span>
                        <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-navy'}`}>{plan.commission}</span>
                      </div>
                    )}
                    {plan.leverage && (
                      <div className="pc-row flex justify-between py-2.5">
                        <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-navy/45'}`}>Leverage</span>
                        <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-navy'}`}>{plan.leverage}</span>
                      </div>
                    )}
                    {plan.tradeSize && (
                      <div className="pc-row flex justify-between py-2.5">
                        <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-navy/45'}`}>Trade Size</span>
                        <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-navy'}`}>{plan.tradeSize}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Features */}
                {plan.features.length > 0 && (
                  <ul className="space-y-2.5 mb-6 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="pc-row flex items-start gap-2.5">
                        <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${plan.highlighted ? 'bg-lime' : 'bg-navy/30'}`} />
                        <span className={`font-body text-xs leading-relaxed ${plan.highlighted ? 'text-white/60' : 'text-navy/55'}`}>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* CTAs */}
                <div className="pc-row mt-auto flex flex-col gap-2.5">
                  <button
                    className={`w-full py-3 font-heading text-xs uppercase tracking-widest transition-all duration-300 ${
                      plan.highlighted
                        ? 'bg-lime text-navy hover:bg-lime/90'
                        : 'border border-navy/20 text-navy hover:bg-navy hover:text-white'
                    }`}
                  >
                    Get Started
                  </button>
                  <button
                    className={`w-full py-3 font-heading text-xs uppercase tracking-widest transition-all duration-300 ${
                      plan.highlighted
                        ? 'border border-white/20 text-white hover:bg-white/10'
                        : 'border border-navy/10 text-navy/50 hover:text-navy hover:border-navy/30'
                    }`}
                  >
                    Contact Now
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
