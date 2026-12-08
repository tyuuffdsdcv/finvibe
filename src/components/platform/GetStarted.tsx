'use client'
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import t from '@/data/text.json'

gsap.registerPlugin(ScrollTrigger)

function ParticleBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = canvas.offsetWidth
    let H = canvas.offsetHeight
    canvas.width = W
    canvas.height = H

    const mouse = { x: W / 2, y: H / 2 }
    const COUNT = 90

    type Particle = {
      x: number; y: number; vx: number; vy: number
      r: number; alpha: number; baseAlpha: number
    }

    const particles: Particle[] = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.8 + 0.6,
      alpha: Math.random() * 0.4 + 0.1,
      baseAlpha: Math.random() * 0.4 + 0.1,
    }))

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    canvas.addEventListener('mousemove', onMouseMove)

    // Draw only while the canvas is on screen and the tab is visible; the loop
    // previously ran for the whole visit. Particles simply resume from where
    // they were, which looks identical to an uninterrupted drift.
    let raf = 0
    let isOnScreen = true
    let isPageVisible = !document.hidden
    const LIME = '206,255,0'
    const CONNECT_DIST = 100
    const REPEL_DIST = 90

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      for (const p of particles) {
        const dx = mouse.x - p.x
        const dy = mouse.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < REPEL_DIST) {
          const force = (REPEL_DIST - dist) / REPEL_DIST
          p.vx -= (dx / dist) * force * 0.6
          p.vy -= (dy / dist) * force * 0.6
          p.alpha = Math.min(p.baseAlpha + force * 0.5, 0.9)
        } else {
          p.alpha += (p.baseAlpha - p.alpha) * 0.04
        }

        p.vx *= 0.98
        p.vy *= 0.98
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = W
        if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H
        if (p.y > H) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${LIME},${p.alpha})`
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.sqrt(dx * dx + dy * dy)
          if (d < CONNECT_DIST) {
            const opacity = (1 - d / CONNECT_DIST) * 0.18
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${LIME},${opacity})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      raf = isOnScreen && isPageVisible ? requestAnimationFrame(draw) : 0
    }
    draw()

    const start = () => {
      if (isOnScreen && isPageVisible && raf === 0) raf = requestAnimationFrame(draw)
    }
    const stop = () => {
      if (raf !== 0) cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([entry]) => {
      isOnScreen = entry.isIntersecting
      if (isOnScreen) start()
      else stop()
    })
    io.observe(canvas)
    const onVisibility = () => {
      isPageVisible = !document.hidden
      if (isPageVisible) start()
      else stop()
    }
    document.addEventListener('visibilitychange', onVisibility)

    const onResize = () => {
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width = W
      canvas.height = H
    }
    window.addEventListener('resize', onResize)

    return () => {
      stop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

function IconRegister() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-lime">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  )
}

function IconFund() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-lime">
      <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
      <line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  )
}

function IconTrade() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-lime">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
      <polyline points="16 7 22 7 22 13"/>
    </svg>
  )
}

const gs = t.platform.getStarted

const STEP_ICONS = [IconRegister, IconFund, IconTrade]

const STEPS = gs.steps.map((s, i) => ({ ...s, Icon: STEP_ICONS[i] }))

// Circle diameter in px (w-52 = 208px), so center is at 104px from top of each step column
const CIRCLE_PX = 208

export default function GetStarted() {
  const sectionRef  = useRef<HTMLDivElement>(null)
  const sparkRef    = useRef<HTMLDivElement>(null)
  const trackRef    = useRef<HTMLDivElement>(null)
  const sparkRefV   = useRef<HTMLDivElement>(null)
  const trackRefV   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header word reveal
      gsap.from('.gs-word', {
        yPercent: 110,
        stagger: 0.08,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.gs-header',
          start: 'top 80%',
          toggleActions: 'restart none restart none',
        },
      })

      // Horizontal spark (desktop)
      const spark = sparkRef.current
      if (spark) {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
        tl.fromTo(
          spark,
          { left: 0, opacity: 0 },
          {
            left: '100%',
            duration: 1.4,
            ease: 'power1.inOut',
            opacity: 1,
          }
        )
      }

      // Vertical spark (mobile)
      const sparkV = sparkRefV.current
      if (sparkV) {
        const tlV = gsap.timeline({ repeat: -1, repeatDelay: 1.2 })
        tlV.fromTo(
          sparkV,
          { top: 0, opacity: 0 },
          {
            top: '100%',
            duration: 1.4,
            ease: 'power1.inOut',
            opacity: 1,
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="get-started" className="relative bg-navy py-28 md:py-40 overflow-hidden">

      {/* Interactive particle background */}
      <ParticleBg />
      {/* Soft center glow behind steps */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-lime/[0.05] blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="gs-header text-center mb-16 md:mb-24">
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-white/70 mb-6">{gs.eyebrow}</p>
          <h2>
            {gs.heading.map(line => (
              <div key={line} className="overflow-hidden">
                {line.split(' ').map(w => (
                  <div key={w} className="inline-block clip-line overflow-hidden mr-[0.25em]">
                    <span className="gs-word block font-heading text-[clamp(2.4rem,5vw,5.2rem)] leading-[0.9] tracking-tight uppercase text-white">
                      {w}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </h2>
        </div>

        {/* Steps */}
        <div className="gs-steps relative flex flex-col md:flex-row items-center md:items-start justify-center gap-16 md:gap-0">

          {/*
            Electrical track - desktop only.
            Spans from center of circle 1 to center of circle 3.
            Each step is flex-1 (33.33%), circle is centered → centers at 16.67%, 50%, 83.33%.
            We position the track from 16.67% to 83.33% at the circle center height.
          */}
          <div
            ref={trackRef}
            className="hidden md:block absolute z-0 pointer-events-none overflow-visible"
            style={{
              top: CIRCLE_PX / 2 - 1,
              left: '16.67%',
              right: '16.67%',
              height: 2,
            }}
          >
            {/* Static dashed track */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'repeating-linear-gradient(90deg, rgba(206,255,0,0.35) 0px, rgba(206,255,0,0.35) 5px, transparent 5px, transparent 10px)',
              }}
            />

            {/* Glowing spark - animated by GSAP */}
            <div
              ref={sparkRef}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{
                width: 48,
                height: 6,
                borderRadius: 9999,
                background: 'radial-gradient(ellipse at center, #ceff00 0%, rgba(206,255,0,0.6) 50%, transparent 100%)',
                boxShadow: '0 0 12px 4px rgba(206,255,0,0.5), 0 0 24px 8px rgba(206,255,0,0.2)',
                filter: 'blur(1px)',
              }}
            />
          </div>

          {/*
            Electrical track - mobile only, vertical.
            Runs from center of circle 1 to center of circle 3.
            bottom offset = CIRCLE_PX/2 + approx description block height (~70 px).
          */}
          <div
            ref={trackRefV}
            className="md:hidden absolute z-0 pointer-events-none overflow-visible"
            style={{
              top:  CIRCLE_PX / 2 - 1,
              bottom: CIRCLE_PX / 2 + 70,
              left: '50%',
              transform: 'translateX(-50%)',
              width: 2,
            }}
          >
            {/* Static dashed track */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'repeating-linear-gradient(180deg, rgba(206,255,0,0.35) 0px, rgba(206,255,0,0.35) 5px, transparent 5px, transparent 10px)',
              }}
            />

            {/* Glowing spark - animated by GSAP */}
            <div
              ref={sparkRefV}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0"
              style={{
                width: 6,
                height: 48,
                borderRadius: 9999,
                background: 'radial-gradient(ellipse at center, #ceff00 0%, rgba(206,255,0,0.6) 50%, transparent 100%)',
                boxShadow: '0 0 12px 4px rgba(206,255,0,0.5), 0 0 24px 8px rgba(206,255,0,0.2)',
                filter: 'blur(1px)',
              }}
            />
          </div>

          {STEPS.map((step, i) => (
            <div key={step.title} className="relative z-10 flex flex-col items-center text-center md:flex-1">

              {/* Circle */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
                className="group relative w-52 h-52 rounded-full border border-lime/30 bg-[#061324] flex flex-col items-center justify-center hover:border-lime hover:bg-[#0a1e38] transition-all duration-300 shadow-[0_0_40px_rgba(206,255,0,0.08)]"
              >
                {/* Spinning dashed ring */}
                <div
                  className="absolute inset-[-10px] rounded-full border border-dashed border-white/20 animate-spin-slow pointer-events-none"
                  style={{ animationDuration: `${9 + i * 3}s` }}
                />
                <span className="mb-3"><step.Icon /></span>
                <h3 className="font-heading text-base uppercase tracking-tight text-white group-hover:text-white/60 transition-colors duration-300">
                  {step.title}
                </h3>
              </motion.div>

              {/* Description */}
              <p className="font-body text-sm font-bold text-white/70 leading-relaxed mt-6 max-w-[160px] relative z-10 px-2">{step.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
