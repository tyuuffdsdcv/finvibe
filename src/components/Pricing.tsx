'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PLANS = [
  {
    name: 'Standard STP',
    deposit: '$100',
    depositLabel: 'Minimum Deposit',
    spreads: 'Standard',
    commission: '0',
    leverage: 'Dynamic',
    tradeSize: 'From 0.01',
    swap: null,
    features: [],
    highlighted: false,
  },
  {
    name: 'Advance VIP',
    deposit: '$25,000',
    depositLabel: 'Minimum Deposit',
    spreads: 'Tight',
    commission: '0',
    leverage: 'Dynamic',
    tradeSize: 'From 0.01',
    swap: null,
    features: [],
    highlighted: true,
  },
  {
    name: 'RAW Account',
    deposit: '$50,000',
    depositLabel: 'Minimum Deposit',
    spreads: 'Ultra-Low',
    commission: 'Minimal',
    leverage: 'Dynamic',
    tradeSize: 'From 0.01',
    swap: null,
    features: [],
    highlighted: false,
  },
  {
    name: 'Standard Islamic',
    deposit: '$100',
    depositLabel: 'Minimum Deposit',
    spreads: 'Standard',
    commission: '0',
    leverage: 'Up to 1:500',
    tradeSize: 'From 0.01',
    swap: 'Free For 14 Days',
    features: [],
    highlighted: false,
  },
]

export default function Pricing() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Label fade in
      gsap.from('.pc-label', {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pc-label',
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })

      // Hero image
      gsap.from('.pc-hero-img', {
        opacity: 0,
        scale: 0.85,
        y: 24,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pc-hero-img',
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })

      // Heading words sweep up
      gsap.from('.pc-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.pc-tagline',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      // Divider scrubs in
      gsap.fromTo(
        '.pc-divider',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pc-divider',
            start: 'top 90%',
            end: 'top 65%',
            scrub: 1,
          },
        }
      )

      // Subtitle
      gsap.fromTo(
        '.pc-sub',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.pc-sub',
            start: 'top 90%',
            end: 'top 65%',
            scrub: 1,
          },
        }
      )

      // Cards slide in one by one
      gsap.from('.pc-card', {
        x: -60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pc-cards',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      // Card inner rows scrub
      gsap.utils.toArray<HTMLElement>('.pc-row').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 72%',
              scrub: 1,
            },
          }
        )
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-white/[0.04] blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-20 md:py-24 lg:py-32 min-h-screen flex flex-col justify-center">

        {/* Header */}
        <div className="mb-10 md:mb-14 flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-8 lg:justify-between">
          <div className="flex-1">
            <p className="pc-label font-body text-[11px] uppercase tracking-[0.3em] text-white/50 mb-5">
              Account Types
            </p>

            <div className="pc-tagline mb-4">
              <div className="overflow-hidden mb-2">
                {['Choose', 'Your', 'Account', 'Type'].map((w) => (
                  <div key={w} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
                    <span className="block font-heading text-[clamp(2rem,4vw,4rem)] leading-[0.95] tracking-tight text-white">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
              <div className="overflow-hidden">
                {['the', 'Power', 'is', 'in', 'Your', 'Hands!'].map((w, i) => (
                  <div key={`${w}-${i}`} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
                    <span className="pc-word block font-heading text-[clamp(2rem,4vw,4rem)] leading-[0.95] tracking-tight text-white/50">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pc-divider origin-left w-full h-px bg-white/[0.1] mb-4" />

            <p className="pc-sub font-body text-white/50 text-sm md:text-base max-w-xl">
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
            className="pc-hero-img block w-[100px] sm:w-[120px] lg:w-[140px] xl:w-[180px] shrink-0 select-none drop-shadow-xl mx-auto lg:mx-0"
          />
        </div>

        {/* Cards */}
        <div className="pc-cards grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-7">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`pc-card relative border flex flex-col p-6 md:p-7 lg:p-8 transition-transform duration-300 hover:scale-[1.04] hover:z-10 ${
                plan.highlighted
                  ? 'bg-navy border-lime/30 shadow-2xl'
                  : 'bg-white/[0.04] border-white/[0.1]'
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
                <div className={`w-7 h-0.5 mb-3 ${plan.highlighted ? 'bg-lime' : 'bg-white/20'}`} />
                <h3 className="font-heading text-xl md:text-2xl tracking-wide text-white whitespace-nowrap truncate">
                  {plan.name}
                </h3>
              </div>

              {/* Deposit */}
              <div className="pc-row mb-6">
                <div className={`font-body text-[10px] uppercase tracking-widest mb-1 ${plan.highlighted ? 'text-white/40' : 'text-white/35'}`}>
                  {plan.depositLabel}
                </div>
                <div className={`font-heading text-[clamp(1.8rem,3.5vw,2.6rem)] leading-none ${plan.highlighted ? 'text-lime' : 'text-lime'}`}>
                  {plan.deposit}
                </div>
              </div>

              {/* Stats rows */}
              {(plan.spreads || plan.commission || plan.leverage || plan.tradeSize || plan.swap) && (
                <div className={`divide-y mb-6 ${plan.highlighted ? 'divide-white/[0.08]' : 'divide-white/[0.07]'}`}>
                  {plan.spreads && (
                    <div className="pc-row flex justify-between py-2.5">
                      <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-white/45'}`}>Spreads</span>
                      <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.spreads}</span>
                    </div>
                  )}
                  {plan.commission && (
                    <div className="pc-row flex justify-between py-2.5">
                      <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-white/45'}`}>Commission</span>
                      <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.commission}</span>
                    </div>
                  )}
                  {plan.leverage && (
                    <div className="pc-row flex justify-between py-2.5">
                      <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-white/45'}`}>Leverage</span>
                      <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.leverage}</span>
                    </div>
                  )}
                  {plan.tradeSize && (
                    <div className="pc-row flex justify-between py-2.5">
                      <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-white/45'}`}>Trade Size</span>
                      <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.tradeSize}</span>
                    </div>
                  )}
                  {plan.swap && (
                    <div className="pc-row flex justify-between py-2.5">
                      <span className={`font-body text-xs ${plan.highlighted ? 'text-white/50' : 'text-white/45'}`}>Swap</span>
                      <span className={`font-heading text-xs ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.swap}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Features */}
              {plan.features.length > 0 && (
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="pc-row flex items-start gap-2.5">
                      <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${plan.highlighted ? 'bg-lime' : 'bg-white/30'}`} />
                      <span className={`font-body text-xs leading-relaxed ${plan.highlighted ? 'text-white/60' : 'text-white/55'}`}>{f}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* CTAs */}
              <div className="pc-row mt-auto flex flex-col gap-2.5">
                <a
                  href="https://my.finvibescapital.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 font-heading text-xs uppercase tracking-widest transition-all duration-300 text-center ${
                    plan.highlighted
                      ? 'bg-lime text-navy hover:bg-lime/90'
                      : 'border border-white/10 text-white/50 hover:text-white hover:border-white/30'
                  }`}
                >
                  Register Now
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
