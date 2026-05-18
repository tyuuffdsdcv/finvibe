'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  baseX: number
  baseY: number
  opacity: number
  pulseOffset: number
}

const PARTICLE_COUNT = 110
const MAX_DIST = 130
const MOUSE_RADIUS = 110
const MOUSE_FORCE = 0.045
const RETURN_FORCE = 0.018
const FRICTION = 0.88

export default function ParticleField() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: -9999, y: -9999 })
  const particles = useRef<Particle[]>([])
  const rafId = useRef<number>(0)
  const active = useRef(false)
  const headingRef = useRef<HTMLDivElement>(null)

  /* ── canvas setup ── */
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initParticles()
    }

    const initParticles = () => {
      const w = canvas.width
      const h = canvas.height
      particles.current = Array.from({ length: PARTICLE_COUNT }, () => {
        const x = Math.random() * w
        const y = Math.random() * h
        return {
          x, y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 0.8 + Math.random() * 1.8,
          baseX: x,
          baseY: y,
          opacity: 0.3 + Math.random() * 0.7,
          pulseOffset: Math.random() * Math.PI * 2,
        }
      })
    }

    const draw = (time: number) => {
      if (!active.current) { rafId.current = requestAnimationFrame(draw); return }
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const ps = particles.current
      const mx = mouse.current.x
      const my = mouse.current.y
      const t = time * 0.001

      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]

        /* mouse repulsion */
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_RADIUS && dist > 0) {
          const force = (1 - dist / MOUSE_RADIUS) * MOUSE_FORCE
          p.vx += (dx / dist) * force * 12
          p.vy += (dy / dist) * force * 12
        }

        /* drift back to base */
        p.vx += (p.baseX - p.x) * RETURN_FORCE
        p.vy += (p.baseY - p.y) * RETURN_FORCE
        p.vx *= FRICTION
        p.vy *= FRICTION
        p.x += p.vx
        p.y += p.vy

        /* wrap edges */
        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        /* pulse opacity */
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.2 + p.pulseOffset)
        const alpha = p.opacity * (0.55 + 0.45 * pulse)

        /* draw dot */
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(206,255,0,${alpha})`
        ctx.fill()

        /* draw connections */
        for (let j = i + 1; j < ps.length; j++) {
          const q = ps[j]
          const ex = p.x - q.x
          const ey = p.y - q.y
          const edgeDist = Math.sqrt(ex * ex + ey * ey)
          if (edgeDist < MAX_DIST) {
            const lineAlpha = (1 - edgeDist / MAX_DIST) * 0.18
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(206,255,0,${lineAlpha})`
            ctx.lineWidth = 0.7
            ctx.stroke()
          }
        }
      }

      rafId.current = requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    rafId.current = requestAnimationFrame(draw)

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    const handleMouseLeave = () => { mouse.current = { x: -9999, y: -9999 } }
    canvas.addEventListener('mousemove', handleMouseMove)
    canvas.addEventListener('mouseleave', handleMouseLeave)

    /* ScrollTrigger activation */
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: () => { active.current = true },
      onLeave: () => { active.current = false },
      onEnterBack: () => { active.current = true },
      onLeaveBack: () => { active.current = false },
    })

    return () => {
      cancelAnimationFrame(rafId.current)
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMouseMove)
      canvas.removeEventListener('mouseleave', handleMouseLeave)
      st.kill()
    }
  }, [])

  /* ── heading animation ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pf-word', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: { trigger: '.pf-header', start: 'top 82%' },
      })
      gsap.from('.pf-sub', {
        opacity: 0,
        y: 16,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.4,
        scrollTrigger: { trigger: '.pf-header', start: 'top 82%' },
      })
      gsap.from('.pf-stat', {
        opacity: 0,
        y: 30,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        delay: 0.6,
        scrollTrigger: { trigger: '.pf-header', start: 'top 82%' },
      })
    }, headingRef)
    return () => ctx.revert()
  }, [])

  const words = ['INTELLIGENCE', 'IN', 'MOTION']

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy overflow-hidden py-20 md:py-32"
    >
      {/* Particle canvas — full section background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-crosshair"
      />

      {/* Subtle radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,transparent_40%,rgba(0,13,56,0.7)_100%)] pointer-events-none" />

      {/* Content */}
      <div ref={headingRef} className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="pf-header text-center mb-16 md:mb-24">
          <div className="overflow-hidden mb-3">
            <p className="pf-sub font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
              AI-Powered Market Engine
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-0">
            {words.map((w, i) => (
              <div key={i} className="overflow-hidden">
                <span
                  className="pf-word block font-heading text-[clamp(2.8rem,5.5vw,6rem)] leading-[0.9] uppercase tracking-tight"
                  style={{ color: i === 0 ? '#ceff00' : 'white' }}
                >
                  {w}
                </span>
              </div>
            ))}
          </div>
          <div className="overflow-hidden mt-4">
            <p className="pf-sub font-body text-sm text-white/40 max-w-lg mx-auto leading-relaxed">
              Every trade, every insight, every signal — processed in real time
              across our distributed AI network.
            </p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-lime/10 border border-lime/10">
          {[
            { value: '<3ms',   label: 'Execution Latency' },
            { value: '99.9%',  label: 'Uptime SLA' },
            { value: '50+',    label: 'Global Data Feeds' },
            { value: '24 / 5', label: 'Market Coverage' },
          ].map((s) => (
            <div
              key={s.label}
              className="pf-stat bg-navy/80 backdrop-blur-sm px-8 py-8 text-center group hover:bg-lime/5 transition-colors duration-300"
            >
              <p className="font-heading text-[clamp(1.8rem,3vw,2.8rem)] text-lime leading-none mb-2 group-hover:scale-105 transition-transform duration-300 inline-block">
                {s.value}
              </p>
              <p className="font-body text-[11px] uppercase tracking-[0.25em] text-white/40">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom hint */}
        <p className="text-center font-body text-[10px] uppercase tracking-[0.3em] text-white/20 mt-8">
          Move your cursor through the field above
        </p>

      </div>
    </section>
  )
}
