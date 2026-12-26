'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { playWhileVisible, scrollReveal, settleForReducedMotion } from '@/lib/motion'
import { setupSection } from '@/lib/section-setup'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const cs = t.circuitSection

const TRACE_BASE = [
  { id: 'l1', d: 'M 490 208 L 355 208 L 355 62 L 18 62',     lx: 28,   ly: 55,  side: 'l', ex: 18,   ey: 62,  delay: 0 },
  { id: 'l2', d: 'M 490 230 L 285 230 L 285 168 L 18 168',   lx: 28,   ly: 161, side: 'l', ex: 18,   ey: 168, delay: 0.14 },
  { id: 'l3', d: 'M 490 270 L 285 270 L 285 332 L 18 332',   lx: 28,   ly: 325, side: 'l', ex: 18,   ey: 332, delay: 0.28 },
  { id: 'l4', d: 'M 490 292 L 355 292 L 355 438 L 18 438',   lx: 28,   ly: 431, side: 'l', ex: 18,   ey: 438, delay: 0.42 },
  { id: 'r1', d: 'M 710 208 L 845 208 L 845 62 L 1182 62',   lx: 1172, ly: 55,  side: 'r', ex: 1182, ey: 62,  delay: 0.07 },
  { id: 'r2', d: 'M 710 230 L 915 230 L 915 168 L 1182 168', lx: 1172, ly: 161, side: 'r', ex: 1182, ey: 168, delay: 0.21 },
  { id: 'r3', d: 'M 710 270 L 915 270 L 915 332 L 1182 332', lx: 1172, ly: 325, side: 'r', ex: 1182, ey: 332, delay: 0.35 },
  { id: 'r4', d: 'M 710 292 L 845 292 L 845 438 L 1182 438', lx: 1172, ly: 431, side: 'r', ex: 1182, ey: 438, delay: 0.49 },
]

const TRACES = TRACE_BASE.map((tr, i) => ({ ...tr, label: cs.traceLabels[i] }))

const PIN_Y = [208, 230, 250, 270, 292]

export default function CircuitSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => setupSection(() => {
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
            scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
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
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
      })

      /* ── traveling pulses ── */
      const pulses: gsap.core.Timeline[] = []
      TRACES.forEach(({ id, delay }) => {
        const pulseEl = document.querySelector<SVGCircleElement>(`#cpulse-${id}`)
        if (!pulseEl) return

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.6 + Math.random() * 1.4,
          delay: delay + 2.2 + Math.random() * 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
        })

        tl.set(pulseEl, { opacity: 0 })
        tl.to(pulseEl, {
          motionPath: { path: `#cpath-${id}`, align: `#cpath-${id}`, alignOrigin: [0.5, 0.5] },
          duration: 1.8 + Math.random() * 0.5,
          ease: 'none',
        })
        tl.to(pulseEl, { opacity: 1, duration: 0.12 }, 0.04)
        tl.to(pulseEl, { opacity: 0, duration: 0.18 }, '-=0.18')
        pulses.push(tl)
      })

      /* ── chip glow breathe ── */
      const chipGlow = gsap.to('#chip-glow', {
        opacity: 0.55,
        scale: 1.18,
        duration: 2.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        transformOrigin: '600px 250px',
        paused: true,
      })

      /* ── corner blink ── */
      const corners = gsap.to('.chip-corner', {
        opacity: 1,
        stagger: { each: 0.15, repeat: -1, yoyo: true },
        duration: 0.8,
        ease: 'sine.inOut',
        paused: true,
      })

      /* ── looping effects only run while the section is on screen ── */
      playWhileVisible(sectionRef.current, [chipGlow, corners])
      // Pulses start after the draw-in (their own trigger above); once started,
      // pause them whenever the section is off screen.
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) =>
          pulses.forEach((tl) => {
            if (tl.totalTime() > 0) tl.paused(!self.isActive)
          }),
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
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      })

      /* ── stats scrub in ── */
      gsap.utils.toArray<HTMLElement>('.circ-stat').forEach((el) => {
        scrollReveal(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1 }, { start: 'top 95%', end: 'top 58%' })
      })

      /* ── label fade ── */
      gsap.from('.c-label', {
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        delay: 2.2,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
      })

    }, sectionRef)
    settleForReducedMotion(ctx)

    // Re-measure after full page renders (new sections changed page height)
    const id = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => { clearTimeout(id); ctx.revert() }
  }), [])

  return (
    <section ref={sectionRef} className="relative bg-navy overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 bg-grid opacity-[0.12] pointer-events-none" />

      {/* Header */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 text-center mb-12 md:mb-20">

        {/* Word-by-word heading */}
        <h2 className="circ-heading overflow-hidden mb-10 md:mb-14">
          {cs.heading.map((w, i) => (
            <span key={i} className="overflow-hidden inline-block mr-[0.3em] last:mr-0">
              <span className="circ-word inline-block font-heading text-[clamp(2.2rem,4.5vw,5rem)] leading-[0.95] tracking-tight text-white">
                {w}
              </span>
            </span>
          ))}
        </h2>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08]">
          {cs.stats.map(({ value, label }) => (
            <div key={label} className="circ-stat group bg-navy px-8 py-10 hover:bg-white/[0.04] transition-colors duration-500 cursor-default">
              <div className="w-8 h-[3px] bg-lime mb-6 mx-auto" />
              <div className="font-heading text-[clamp(2.4rem,4vw,3.8rem)] leading-none text-white tracking-tight tabular-nums">
                {value}
              </div>
              <div className="mt-3 font-body text-[10px] uppercase tracking-[0.3em] text-white/40">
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
            {/* Laser bloom filter - wide soft halo */}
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

          {/* Logo */}
          <svg x={520} y={222} width={160} height={52} viewBox="0 0 200 65" fill="none" xmlns="http://www.w3.org/2000/svg" opacity="0.9">
            <g clipPath="url(#logoClip)">
              <path d="M58.2595 17.3813C59.3028 16.5539 60.7297 16.1374 62.5345 16.1374C63.3635 16.1374 64.1475 16.2443 64.8863 16.4638C65.6251 16.6777 66.285 16.9873 66.8602 17.3813V14.0322C66.2116 13.7058 65.501 13.4581 64.7227 13.278C63.9501 13.0979 63.1267 13.0078 62.2638 13.0078C60.3857 13.0078 58.784 13.3793 57.4473 14.1167C56.1107 14.854 55.0955 15.8559 54.3905 17.1111C53.6856 18.3719 53.3359 19.8298 53.3359 21.4846V25.4247H48.1416V28.4473H53.3359V51.6093H56.6916V28.4473H63.0195V25.4247H56.6916V21.5353C56.6916 19.5934 57.2161 18.2087 58.2595 17.3757V17.3813Z" fill="#CEFF00"/>
              <path d="M68.8628 25.4248H65.7891V28.453H68.8628V51.6151H72.2128V25.4248H71.5135H68.8628Z" fill="#CEFF00"/>
              <path d="M96.3173 26.5901C94.4223 25.4194 92.1269 24.834 89.4198 24.834C86.7126 24.834 84.5413 25.4306 82.6858 26.6183C80.8246 27.8059 79.4034 29.4101 78.4108 31.4252C77.4182 33.4402 76.9219 35.7086 76.9219 38.2302V51.6209H80.2776V38.5004C80.2776 36.6261 80.6273 34.9037 81.3322 33.3164C82.0372 31.7347 83.0637 30.457 84.4172 29.4833C85.7708 28.5095 87.4345 28.0254 89.4198 28.0254C91.405 28.0254 93.1985 28.5095 94.5859 29.4833C95.9733 30.457 97.0279 31.7404 97.7498 33.3446C98.4717 34.9487 98.8327 36.6824 98.8327 38.5567V51.6209H102.188V38.174C102.188 35.6523 101.681 33.3896 100.671 31.3689C99.6617 29.3538 98.2066 27.7609 96.3173 26.5901Z" fill="#CEFF00"/>
              <path d="M117.281 47.5852C117.173 47.8722 117.015 48.1086 116.818 48.2888C116.621 48.4689 116.356 48.5589 116.034 48.5589C115.747 48.5589 115.493 48.4689 115.278 48.2888C115.064 48.1086 114.901 47.8779 114.793 47.5852L106.407 24.9072H102.837L111.658 48.4464C112.052 49.5271 112.65 50.3376 113.445 50.878C114.241 51.4183 115.104 51.6885 116.04 51.6885C116.976 51.6885 117.878 51.4183 118.64 50.878C119.395 50.3376 119.971 49.5271 120.371 48.4464L129.243 24.9072H125.673L117.286 47.5852H117.281Z" fill="#CEFF00"/>
              <path d="M137.731 25.4248H134.375V51.6094H137.731V25.4248Z" fill="#CEFF00"/>
              <path d="M137.268 14.4661C136.924 14.2522 136.518 14.1396 136.05 14.1396C135.615 14.1396 135.209 14.2466 134.831 14.4661C134.454 14.68 134.155 14.9783 133.94 15.3554C133.726 15.7326 133.613 16.1547 133.613 16.6219C133.613 17.0891 133.72 17.5112 133.94 17.8883C134.155 18.2655 134.454 18.5638 134.831 18.7777C135.209 18.9916 135.615 19.1041 136.05 19.1041C136.518 19.1041 136.924 18.9972 137.268 18.7777C137.612 18.5638 137.888 18.2655 138.108 17.8883C138.323 17.5112 138.435 17.0891 138.435 16.6219C138.435 16.1547 138.328 15.7326 138.108 15.3554C137.894 14.9783 137.612 14.68 137.268 14.4661Z" fill="#CEFF00"/>
              <path d="M164.024 26.123C161.965 24.9184 159.642 24.3162 157.042 24.3162C154.735 24.3162 152.631 24.8678 150.736 25.9654C148.988 26.9785 147.578 28.3069 146.489 29.9505V12.873H143.134V38.0332C143.134 40.5887 143.749 42.9021 144.972 44.9734C146.196 47.0448 147.86 48.6827 149.952 49.8872C152.045 51.0918 154.368 51.694 156.929 51.694C159.489 51.694 161.909 51.0749 163.962 49.831C166.02 48.587 167.65 46.9322 168.857 44.8608C170.064 42.7895 170.667 40.5155 170.667 38.0332C170.667 35.551 170.075 33.1138 168.88 31.0424C167.69 28.9711 166.065 27.3331 164.012 26.1286L164.024 26.123ZM165.941 43.2679C165.022 44.8496 163.776 46.1217 162.208 47.0729C160.64 48.0298 158.88 48.5026 156.934 48.5026C154.989 48.5026 153.229 48.0241 151.661 47.0729C150.093 46.1217 148.836 44.8496 147.899 43.2679C146.958 41.6863 146.495 39.9414 146.495 38.0276C146.495 36.1139 146.963 34.3633 147.899 32.7648C148.836 31.1606 150.088 29.8829 151.661 28.9317C153.229 27.9804 154.989 27.502 156.934 27.502C158.88 27.502 160.64 27.9804 162.208 28.9317C163.776 29.8885 165.022 31.1663 165.941 32.7648C166.861 34.369 167.323 36.1195 167.323 38.0276C167.323 39.9357 166.861 41.6806 165.941 43.2679Z" fill="#CEFF00"/>
              <path d="M200 37.1666C200 34.6843 199.476 32.4666 198.432 30.5247C197.383 28.5828 195.922 27.0518 194.05 25.9373C192.172 24.8229 189.956 24.2656 187.395 24.2656C184.835 24.2656 182.579 24.8792 180.633 26.1006C178.687 27.3276 177.17 28.9712 176.087 31.0426C175.004 33.1139 174.463 35.4048 174.463 37.9264C174.463 40.4481 175.049 42.8515 176.223 44.9173C177.396 46.9886 179.009 48.6266 181.067 49.8311C183.126 51.0356 185.432 51.6379 187.993 51.6379C190.407 51.6379 192.601 51.0975 194.563 50.0168C196.532 48.9361 198.105 47.3151 199.295 45.1593L196.695 43.7577C195.759 45.4126 194.524 46.6115 192.99 47.3488C191.456 48.0862 189.786 48.4577 187.987 48.4577C185.861 48.4577 183.994 47.9342 182.387 46.8929C180.78 45.8516 179.561 44.4557 178.732 42.7108C178.213 41.6132 177.892 40.4368 177.768 39.176H199.994V37.1778L200 37.1666ZM177.875 36.463C178.055 34.7687 178.552 33.2434 179.364 31.8756C180.176 30.5078 181.265 29.4271 182.635 28.6335C184.005 27.8398 185.59 27.4458 187.395 27.4458C189.2 27.4458 190.734 27.8173 192.104 28.5547C193.475 29.292 194.563 30.339 195.375 31.6842C196.188 33.0351 196.611 34.628 196.644 36.463H177.869H177.875Z" fill="#CEFF00"/>
              <path d="M19.2995 30.6707V15.5633H27.4322C27.8382 15.5633 28.0356 15.3607 28.0356 14.9554V11.7752C28.0356 11.3362 27.8326 11.1166 27.4322 11.1166H19.2995V4.44103H29.784C30.1901 4.44103 30.3931 4.2384 30.3931 3.83313V0.607897C30.3931 0.202632 30.1901 0 29.784 0H14.6467C14.2406 0 14.0376 0.202632 14.0376 0.607897V30.8564C6.05719 32.3649 0 39.3726 0 47.7762C0 57.2718 7.7435 65 17.2579 65C26.7723 65 34.5158 57.2718 34.5158 47.7762C34.5158 38.9674 27.8552 31.6838 19.2939 30.6763L19.2995 30.6707ZM17.2635 59.2362C10.93 59.2362 5.7752 54.0916 5.7752 47.7706C5.7752 41.4496 10.93 36.305 17.2635 36.305C23.5971 36.305 28.7463 41.4496 28.7463 47.7706C28.7463 54.0916 23.5971 59.2362 17.2635 59.2362Z" fill="#CEFF00"/>
            </g>
            <defs>
              <clipPath id="logoClip">
                <rect width="200" height="65" fill="white"/>
              </clipPath>
            </defs>
          </svg>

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
