'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ADVANTAGES = [
  { num: '01', title: 'Faster Execution', desc: '64-bit multi-threaded architecture delivers superior speed compared to MT4', ref: '1' },
  { num: '02', title: 'Multi-Asset Support', desc: 'Trade Forex, Stocks, Futures, and Options from one platform', ref: '4' },
  { num: '03', title: 'Built-in Economic Calendar', desc: 'Integrated fundamental analysis tools with real-time event tracking', ref: '6' },
  { num: '04', title: 'Advanced Backtesting', desc: 'Multi-currency strategy testing with real tick data and optimization', ref: '5' },
  { num: '05', title: 'Flexible Position Management', desc: 'Both hedging and netting systems supported for different strategies', ref: '1' },
  { num: '06', title: 'Depth of Market (DoM)', desc: 'Full Level II pricing visibility for professional trading decisions', ref: '6' },
]


export default function WhyMT5() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const spineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Heading word reveal ──────────────────────────────────────
      gsap.from('.wmt-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.wmt-header', start: 'top 82%' },
      })

      // ── Header divider line ──────────────────────────────────────
      gsap.from('.wmt-divider', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.wmt-header', start: 'top 70%' },
      })

      // ── Progress spine draws on scroll ───────────────────────────
      if (spineRef.current) {
        gsap.fromTo(spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: '.wmt-timeline',
              start: 'top 65%',
              end: 'bottom 35%',
              scrub: 1,
            },
          }
        )
      }

      // ── Each advantage row scrubs in ─────────────────────────────
      gsap.utils.toArray<HTMLElement>('.wmt-adv-row').forEach((row, i) => {
        const card = row.querySelector<HTMLElement>('.adv-card')
        const ghost = row.querySelector<HTMLElement>('.adv-ghost')
        const isLeft = i % 2 === 0

        if (card) {
          gsap.fromTo(card,
            { x: isLeft ? -80 : 80, opacity: 0 },
            {
              x: 0, opacity: 1, ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 90%', end: 'top 42%', scrub: 1.2 },
            }
          )
        }

        if (ghost) {
          gsap.fromTo(ghost,
            { x: isLeft ? 60 : -60, opacity: 0 },
            {
              x: 0, opacity: 1, ease: 'none',
              scrollTrigger: { trigger: row, start: 'top 90%', end: 'top 42%', scrub: 1.2 },
            }
          )
        }
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="why-mt5" className="relative bg-navy overflow-hidden">

      {/* Ambient bleed */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-lime/[0.03] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-lime/[0.025] blur-[120px] pointer-events-none" />

      {/* ── HEADER ─────────────────────────────────────────────── */}
      <div className="wmt-header max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pt-28 md:pt-40 pb-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-6 h-px bg-lime" />
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                Key Advantages
              </p>
            </div>
            <div>
              {['WHY TRADERS', 'CHOOSE MT5'].map(line => (
                <div key={line} className="overflow-hidden">
                  {line.split(' ').map(w => (
                    <div key={w} className="inline-block overflow-hidden mr-[0.25em]">
                      <span className="wmt-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <p className="max-w-xs text-white/45 font-body text-sm leading-relaxed">
            Key advantages that set MetaTrader 5 apart from other trading platforms.
          </p>
        </div>
        <div className="wmt-divider origin-left mt-10 w-full h-px bg-white/[0.1]" />
      </div>

      {/* ── TIMELINE ───────────────────────────────────────────── */}
      <div className="wmt-timeline relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 pb-28 md:pb-40">

        {/* Vertical progress spine — desktop only */}
        <div className="absolute left-6 md:left-12 lg:left-24 top-0 bottom-0 w-px bg-white/[0.06] hidden lg:block">
          <div ref={spineRef} className="absolute top-0 left-0 w-full bg-lime" style={{ height: '100%', transform: 'scaleY(0)', transformOrigin: 'top' }} />
        </div>

        {ADVANTAGES.map((a, i) => {
          const isLeft = i % 2 === 0
          return (
            <div
              key={a.num}
              className="wmt-adv-row relative lg:pl-16 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-0 items-center py-12 md:py-16 border-b border-white/[0.05] last:border-0"
            >

              {isLeft ? (
                <>
                  {/* Card — left */}
                  <div className="adv-card lg:pr-16 xl:pr-24">
                    <AdvCard a={a} />
                  </div>
                  {/* Ghost number — right */}
                  <div className="adv-ghost hidden lg:flex items-center justify-end w-[260px] xl:w-[320px]">
                    <span className="font-heading text-[clamp(5rem,10vw,9rem)] leading-none text-white/[0.05] select-none tabular-nums">
                      {a.num}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {/* Ghost number — left (only on very wide screens to keep layout clean) */}
                  <div className="adv-ghost hidden xl:flex items-center justify-start absolute left-16 top-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="font-heading text-[clamp(5rem,8vw,8rem)] leading-none text-white/[0.04] select-none tabular-nums">
                      {a.num}
                    </span>
                  </div>
                  {/* Card — fills full width, offset on xl */}
                  <div className="adv-card lg:col-span-2 xl:col-span-1 xl:col-start-1 xl:pl-64">
                    <AdvCard a={a} />
                  </div>
                  {/* Spacer on lg non-xl */}
                  <div className="hidden lg:block xl:hidden w-[260px]" />
                </>
              )}
            </div>
          )
        })}

      </div>

    </section>
  )
}

// ── Advantage card sub-component ──────────────────────────────────
type Adv = (typeof ADVANTAGES)[number]

function AdvCard({ a }: { a: Adv }) {
  return (
    <motion.div
      whileHover={{ borderColor: 'rgba(206,255,0,0.35)', backgroundColor: 'rgba(206,255,0,0.04)' }}
      transition={{ duration: 0.35 }}
      className="group relative border border-white/[0.09] bg-white/[0.02] p-7 md:p-9 overflow-hidden cursor-default max-w-xl"
    >
      {/* Left lime accent bar */}
      <div className="absolute top-0 left-0 w-0.5 h-0 group-hover:h-full bg-lime transition-all duration-500 ease-out" />

      {/* Top row: number + ref */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <span className="font-heading text-[clamp(1.2rem,2vw,1.6rem)] text-lime/70 tabular-nums">
          {a.num}
        </span>
        <span className="font-body text-[9px] uppercase tracking-[0.25em] text-white/25 border border-white/[0.1] px-2.5 py-1">
          Source [{a.ref}]
        </span>
      </div>

      {/* Title */}
      <h3 className="relative z-10 font-heading text-[clamp(1.3rem,2.5vw,1.9rem)] uppercase tracking-tight text-white mb-3 leading-tight group-hover:text-lime transition-colors duration-400">
        {a.title}
      </h3>

      {/* Description */}
      <p className="relative z-10 font-body text-sm text-white/45 leading-relaxed">
        {a.desc}
      </p>
    </motion.div>
  )
}
