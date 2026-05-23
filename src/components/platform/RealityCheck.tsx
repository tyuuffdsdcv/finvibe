'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const ITEMS = [
  {
    num: '01',

    title: 'Reality Check',
    desc: 'MT5 is just a platform — it does NOT make you money automatically',
    color: 'from-blue-400/20 to-blue-600/5',
    accent: '#60a5fa',
  },
  {
    num: '02',

    title: 'Strategy Required',
    desc: 'You need a proven trading strategy, not just software',
    color: 'from-cyan-400/20 to-cyan-600/5',
    accent: '#22d3ee',
  },
  {
    num: '03',

    title: 'Risk Management',
    desc: 'Proper position sizing and stop losses are essential',
    color: 'from-indigo-400/20 to-indigo-600/5',
    accent: '#818cf8',
  },
  {
    num: '04',

    title: 'Experience Matters',
    desc: 'Most beginners lose money relying on signals without understanding',
    color: 'from-sky-400/20 to-sky-600/5',
    accent: '#38bdf8',
  },
]

export default function RealityCheck() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Header word reveal
      gsap.from('.rc-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.rc-header', start: 'top 82%' },
      })

      // Divider line draws
      gsap.from('.rc-divider', {
        scaleX: 0,
        transformOrigin: 'center',
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rc-header', start: 'top 70%' },
      })

      // Subtitle fade up
      gsap.from('.rc-sub', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rc-header', start: 'top 72%' },
      })

      // Cards — alternating scrub: top-row from left, bottom-row from right
      gsap.utils.toArray<HTMLElement>('.rc-card').forEach((card, i) => {
        const fromLeft = i % 2 === 0
        gsap.fromTo(
          card,
          { x: fromLeft ? -100 : 100, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
              end: 'top 42%',
              scrub: 1.4,
            },
          }
        )
      })

      // Ghost numbers parallax
      gsap.utils.toArray<HTMLElement>('.rc-ghost').forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 40 },
          {
            y: -40,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('.rc-card-wrap') as Element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1 + i * 0.2,
            },
          }
        )
      })

      // Disclaimer bar slides up
      gsap.from('.rc-disclaimer', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.rc-disclaimer', start: 'top 90%' },
      })

      // Ambient orbs drift on scroll
      gsap.utils.toArray<HTMLElement>('.rc-orb').forEach((orb, i) => {
        gsap.fromTo(
          orb,
          { y: 0 },
          {
            y: i % 2 === 0 ? -60 : 60,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 2,
            },
          }
        )
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="reality-check"
      className="relative overflow-hidden py-28 md:py-40"
      style={{ background: 'linear-gradient(160deg, #020c1e 0%, #040f28 40%, #020b1c 100%)' }}
    >

      {/* Ambient orbs */}
      <div className="rc-orb absolute top-[-120px] left-[-80px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.10) 0%, transparent 70%)' }} />
      <div className="rc-orb absolute bottom-[-100px] right-[-60px] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.07) 0%, transparent 70%)' }} />
      <div className="rc-orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)' }} />

      {/* Subtle grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(96,165,250,1) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="rc-header mb-20 md:mb-28">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-6 h-px bg-blue-400/60" />
            <p className="font-body text-[11px] uppercase tracking-[0.3em] text-blue-400/60">
              Before You Trade
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div>
              {['KNOW THE', 'REALITY'].map(line => (
                <div key={line} className="overflow-hidden">
                  {line.split(' ').map(w => (
                    <div key={w} className="inline-block overflow-hidden mr-[0.22em]">
                      <span className="rc-word block font-heading text-[clamp(2.8rem,6vw,6rem)] leading-[0.88] tracking-tight uppercase"
                        style={{ color: '#ffffff' }}>
                        {w}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="rc-sub max-w-sm font-body text-sm leading-relaxed"
              style={{ color: 'rgba(148,163,184,0.65)' }}>
              Four truths every aspiring trader must accept before putting real capital on the line.
            </p>
          </div>

          <div className="rc-divider mt-10 w-full h-px origin-center"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.25), transparent)' }} />
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-20 md:mb-24">
          {ITEMS.map((item, i) => (
            <div key={item.num} className="rc-card-wrap">
              <RealityCard item={item} index={i} />
            </div>
          ))}
        </div>

        {/* Disclaimer banner */}
        <div
          className="rc-disclaimer relative overflow-hidden border px-8 py-7 md:px-12 md:py-9 flex flex-col sm:flex-row sm:items-center gap-5"
          style={{
            borderColor: 'rgba(96,165,250,0.18)',
            background: 'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(2,12,30,0.6) 100%)',
          }}
        >
          {/* Left accent */}
          <div className="absolute left-0 top-0 bottom-0 w-0.5"
            style={{ background: 'linear-gradient(180deg, transparent, #60a5fa, transparent)' }} />

          <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center border"
            style={{ borderColor: 'rgba(96,165,250,0.25)', background: 'rgba(37,99,235,0.12)' }}>
            <div className="w-4 h-4 border-2 rounded-sm rotate-45" style={{ borderColor: '#60a5fa' }} />
          </div>

          <p className="font-body text-sm leading-relaxed"
            style={{ color: 'rgba(148,163,184,0.70)' }}>
            <span className="font-heading text-[13px] uppercase tracking-wide"
              style={{ color: 'rgba(96,165,250,0.90)' }}>
              Trading involves substantial risk.{' '}
            </span>
            Always educate yourself before investing real capital.
          </p>
        </div>

      </div>
    </section>
  )
}

type Item = (typeof ITEMS)[number]

function RealityCard({ item, index }: { item: Item; index: number }) {
  return (
    <motion.div
      className="rc-card group relative border overflow-hidden cursor-default h-full"
      whileHover={{ borderColor: `${item.accent}40` }}
      transition={{ duration: 0.4 }}
      style={{
        borderColor: 'rgba(96,165,250,0.10)',
        background: 'rgba(4,15,40,0.60)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Ghost number */}
      <div className="rc-ghost absolute -right-4 -bottom-6 select-none pointer-events-none z-0">
        <span
          className="font-heading tabular-nums leading-none"
          style={{
            fontSize: 'clamp(6rem,12vw,10rem)',
            color: `${item.accent}08`,
          }}
        >
          {item.num}
        </span>
      </div>

      {/* Hover gradient wash */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0`}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }}
      />

      {/* Left accent bar */}
      <div
        className="absolute left-0 top-0 w-0.5 h-0 group-hover:h-full transition-all duration-500 ease-out"
        style={{ background: item.accent }}
      />

      <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">

        {/* Top row */}
        <div className="flex items-start justify-between mb-8">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center border flex-shrink-0"
            style={{
              borderColor: `${item.accent}25`,
              background: `${item.accent}10`,
            }}
          >
            <div
              className="w-4 h-4 rotate-45 border-2"
              style={{ borderColor: item.accent, background: `${item.accent}18` }}
            />
          </div>
          <span
            className="font-heading tabular-nums text-[clamp(1rem,1.5vw,1.3rem)]"
            style={{ color: `${item.accent}55` }}
          >
            {item.num}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-heading text-[clamp(1.25rem,2.2vw,1.75rem)] uppercase tracking-tight leading-tight mb-4 transition-colors duration-400"
          style={{ color: '#f1f5f9' }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p className="font-body text-sm leading-relaxed mt-auto" style={{ color: 'rgba(148,163,184,0.60)' }}>
          {item.desc}
        </p>

      </div>
    </motion.div>
  )
}
