'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const TRACES = [
  { id: 'l1', d: 'M 490 208 L 355 208 L 355 62 L 18 62',     label: 'FOREX',       lx: 28,   ly: 55,  side: 'l', ex: 18,   ey: 62,  delay: 0 },
  { id: 'l2', d: 'M 490 230 L 285 230 L 285 168 L 18 168',   label: 'SHARES',      lx: 28,   ly: 161, side: 'l', ex: 18,   ey: 168, delay: 0.14 },
  { id: 'l3', d: 'M 490 270 L 285 270 L 285 332 L 18 332',   label: 'METALS',      lx: 28,   ly: 325, side: 'l', ex: 18,   ey: 332, delay: 0.28 },
  { id: 'l4', d: 'M 490 292 L 355 292 L 355 438 L 18 438',   label: 'COMMODITIES', lx: 28,   ly: 431, side: 'l', ex: 18,   ey: 438, delay: 0.42 },
  { id: 'r1', d: 'M 710 208 L 845 208 L 845 62 L 1182 62',   label: 'INDICES',     lx: 1172, ly: 55,  side: 'r', ex: 1182, ey: 62,  delay: 0.07 },
  { id: 'r2', d: 'M 710 230 L 915 230 L 915 168 L 1182 168', label: 'AI INSIGHTS', lx: 1172, ly: 161, side: 'r', ex: 1182, ey: 168, delay: 0.21 },
  { id: 'r3', d: 'M 710 270 L 915 270 L 915 332 L 1182 332', label: 'EXECUTION',   lx: 1172, ly: 325, side: 'r', ex: 1182, ey: 332, delay: 0.35 },
  { id: 'r4', d: 'M 710 292 L 845 292 L 845 438 L 1182 438', label: 'MOBILE APP',  lx: 1172, ly: 431, side: 'r', ex: 1182, ey: 438, delay: 0.49 },
]

const PIN_Y = [208, 230, 250, 270, 292]

export default function CircuitSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {

      /* ── draw-in: animate both glow + core paths ── */
      TRACES.forEach(({ id, delay }) => {
        const core = document.querySelector<SVGPathElement>(`#cpath-${id}`)
        const glow = document.querySelector<SVGPathElement>(`#cglow-${id}`)
        if (!core) return
        const len = core.getTotalLength()

        ;[core, glow].forEach(el => {
          if (!el) return
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len })
          gsap.to(el, {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: 'power2.out',
            delay,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', once: true },
          })
        })
      })

      /* ── endpoint dots ── */
      gsap.from('.c-end-dot', {
        scale: 0,
        opacity: 0,
        stagger: 0.08,
        duration: 0.5,
        ease: 'back.out(2)',
        delay: 1.8,
        transformOrigin: '50% 50%',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', once: true },
      })

      /* ── traveling pulses ── */
      TRACES.forEach(({ id, delay }) => {
        const pulseEl = document.querySelector<SVGCircleElement>(`#cpulse-${id}`)
        if (!pulseEl) return

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.6 + Math.random() * 1.4,
          delay: delay + 2.2 + Math.random() * 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', once: true },
        })

        tl.set(pulseEl, { opacity: 0 })
        tl.to(pulseEl, {
          motionPath: { path: `#cpath-${id}`, align: `#cpath-${id}`, alignOrigin: [0.5, 0.5] },
          duration: 1.8 + Math.random() * 0.5,
          ease: 'none',
        })
        tl.to(pulseEl, { opacity: 1, duration: 0.12 }, 0.04)
        tl.to(pulseEl, { opacity: 0, duration: 0.18 }, '-=0.18')
      })

      /* ── chip glow breathe ── */
      gsap.to('#chip-glow', {
        opacity: 0.55,
        scale: 1.18,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        transformOrigin: '600px 250px',
      })

      /* ── corner blink ── */
      gsap.to('.chip-corner', {
        opacity: 1,
        stagger: { each: 0.15, repeat: -1, yoyo: true },
        duration: 0.8,
        ease: 'sine.inOut',
      })

      /* ── heading word reveal (scroll-driven, reversible) ── */
      gsap.from('.circ-word', {
        yPercent: 110,
        stagger: 0.07,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.circ-heading',
          start: 'top 82%',
          toggleActions: 'play none none reverse',
        },
      })

      /* ── stats scrub in ── */
      gsap.utils.toArray<HTMLElement>('.circ-stat').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 58%',
              scrub: 1,
            },
          }
        )
      })

      /* ── label fade ── */
      gsap.from('.c-label', {
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        delay: 2.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%', once: true },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-white overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-[0.06] pointer-events-none" />

      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 text-center mb-12 md:mb-20">

        {/* Word-by-word heading */}
        <div className="circ-heading overflow-hidden mb-10 md:mb-14">
          {['Unlock', 'Deepest', 'Liquidity', 'for', 'Powerful', 'Growth'].map((w, i) => (
            <div key={i} className="overflow-hidden inline-block mr-[0.3em] last:mr-0">
              <span className="circ-word inline-block font-heading text-[clamp(2.2rem,4.5vw,5rem)] leading-[0.95] tracking-tight uppercase text-navy">
                {w}
              </span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-navy/[0.08]">
          {[
            { value: '100', label: 'Products' },
            { value: '0', label: 'Spread From' },
            { value: '1:100', label: 'Leverage' },
            { value: '24/5', label: 'Trading Hours' },
          ].map(({ value, label }) => (
            <div key={label} className="circ-stat group bg-white px-8 py-10 hover:bg-navy/[0.025] transition-colors duration-500 cursor-default">
              <div className="w-8 h-[3px] bg-lime mb-6 mx-auto" />
              <div className="font-heading text-[clamp(2.4rem,4vw,3.8rem)] leading-none text-navy tracking-tight tabular-nums">
                {value}
              </div>
              <div className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-navy/40">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SVG Circuit */}
      <div className="mx-4 md:mx-10 lg:mx-20 px-3 md:px-6 py-10 bg-navy rounded-2xl">
        <svg
          viewBox="0 0 1200 500"
          className="w-full max-w-[1200px] mx-auto overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Laser bloom filter — wide soft halo */}
            <filter id="laserBloom" x="-60%" y="-600%" width="220%" height="1300%">
              <feGaussianBlur stdDeviation="10" result="blur1" />
              <feGaussianBlur stdDeviation="4" result="blur2" in="SourceGraphic" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Sharp inner glow for core line */}
            <filter id="coreGlow" x="-40%" y="-400%" width="180%" height="900%">
              <feGaussianBlur stdDeviation="1.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Pulse glow */}
            <filter id="pulseGlow" x="-300%" y="-300%" width="700%" height="700%">
              <feGaussianBlur stdDeviation="5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Chip glow gradient */}
            <radialGradient id="chipGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%"   stopColor="#ceff00" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ceff00" stopOpacity="0" />
            </radialGradient>
            {/* Chip body gradient */}
            <linearGradient id="chipBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#01102e" />
              <stop offset="100%" stopColor="#000820" />
            </linearGradient>
          </defs>

          {/* Ambient chip glow */}
          <ellipse id="chip-glow" cx="600" cy="250" rx="190" ry="130"
            fill="url(#chipGlow)" opacity="0.35" />

          {/* ── Laser glow layer (wide soft bloom) ── */}
          {TRACES.map(({ id, d }) => (
            <path
              key={`glow-${id}`}
              id={`cglow-${id}`}
              d={d}
              stroke="rgba(206,255,0,0.2)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#laserBloom)"
            />
          ))}

          {/* ── Laser core layer (sharp dark line) ── */}
          {TRACES.map(({ id, d }) => (
            <path
              key={`core-${id}`}
              id={`cpath-${id}`}
              d={d}
              stroke="#ceff00"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#coreGlow)"
            />
          ))}

          {/* Endpoint dots */}
          {TRACES.map(({ id, ex, ey }) => (
            <g key={`end-${id}`}>
              <circle className="c-end-dot" cx={ex} cy={ey} r="6"
                fill="rgba(206,255,0,0.15)" filter="url(#laserBloom)" />
              <circle className="c-end-dot" cx={ex} cy={ey} r="2.5"
                fill="#ceff00" opacity="0.9" />
            </g>
          ))}

          {/* Chip pins – left */}
          {PIN_Y.map((py) => (
            <rect key={`lp-${py}`}
              x={475} y={py - 3.5} width={15} height={7} rx={1.5}
              fill="#ceff00" opacity="0.25" />
          ))}
          <rect x={475} y={246.5} width={15} height={7} rx={1.5} fill="#ceff00" opacity="0.12" />

          {/* Chip pins – right */}
          {PIN_Y.map((py) => (
            <rect key={`rp-${py}`}
              x={710} y={py - 3.5} width={15} height={7} rx={1.5}
              fill="#ceff00" opacity="0.25" />
          ))}
          <rect x={710} y={246.5} width={15} height={7} rx={1.5} fill="#ceff00" opacity="0.12" />

          {/* Chip body */}
          <rect x={490} y={180} width={220} height={140} rx={7}
            fill="url(#chipBg)" stroke="rgba(206,255,0,0.6)" strokeWidth={1.5} />

          {/* Inner grid lines */}
          <line x1={490} y1={220} x2={710} y2={220} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />
          <line x1={490} y1={260} x2={710} y2={260} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />
          <line x1={490} y1={300} x2={710} y2={300} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />
          <line x1={550} y1={180} x2={550} y2={320} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />
          <line x1={600} y1={180} x2={600} y2={320} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />
          <line x1={650} y1={180} x2={650} y2={320} stroke="rgba(206,255,0,0.06)" strokeWidth={1} />

          {/* Corner decorators */}
          <rect className="chip-corner" x={491} y={181} width={7} height={7} fill="#ceff00" opacity="0.5" />
          <rect className="chip-corner" x={702} y={181} width={7} height={7} fill="#ceff00" opacity="0.5" />
          <rect className="chip-corner" x={491} y={312} width={7} height={7} fill="#ceff00" opacity="0.5" />
          <rect className="chip-corner" x={702} y={312} width={7} height={7} fill="#ceff00" opacity="0.5" />

          {/* Key icon */}
          <g transform="translate(582 212) scale(1.45)" opacity="0.85">
            <path
              d="M12.65 10A5.99 5.99 0 0 0 7 6c-3.31 0-6 2.69-6 6s2.69 6 6 6a5.99 5.99 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"
              fill="#ceff00"
            />
          </g>

          {/* Chip label */}
          <line x1={510} y1={262} x2={690} y2={262} stroke="rgba(206,255,0,0.12)" strokeWidth={1} />
          <text x={600} y={279} textAnchor="middle"
            fill="rgba(206,255,0,0.45)" fontSize={9.5} letterSpacing={3.5} fontWeight="700"
            fontFamily="Syne, sans-serif">FINVIBE</text>
          <text x={600} y={291} textAnchor="middle"
            fill="rgba(206,255,0,0.2)" fontSize={7} letterSpacing={1.5}
            fontFamily="DM Sans, sans-serif">GROWTH ENGINE</text>

          {/* Trace labels */}
          {TRACES.map(({ id, label, lx, ly, side }) => (
            <text key={`lbl-${id}`} className="c-label" x={lx} y={ly}
              textAnchor={side === 'r' ? 'end' : 'start'}
              fill="rgba(255,255,255,0.7)"
              fontSize={9.5} letterSpacing={2.5} fontWeight="700"
              fontFamily="Syne, sans-serif">
              {label}
            </text>
          ))}

          {/* Traveling pulses */}
          {TRACES.map(({ id }) => (
            <circle key={`pulse-${id}`} id={`cpulse-${id}`}
              r={3}
              fill="#ceff00"
              filter="url(#pulseGlow)"
              opacity={0}
            />
          ))}
        </svg>
      </div>
    </section>
  )
}
