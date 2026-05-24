'use client'

import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '200+', label: 'Markets' },
  { value: '0.01s', label: 'Execution' },
  { value: '99.9%', label: 'Uptime' },
]

const FEATURES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L25 9v10L14 25 3 19V9L14 3z" stroke="#ceff00" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="14" cy="14" r="4" fill="#ceff00" />
      </svg>
    ),
    title: 'AI-Powered Signals',
    desc: 'Real-time intelligence that reads the market before it moves.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <polyline points="3,20 9,12 14,16 19,8 25,14" stroke="#ceff00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="14" r="2.5" fill="#ceff00" />
      </svg>
    ),
    title: 'Live Market Data',
    desc: 'Tick-by-tick precision on every instrument, globally.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="3" y="15" width="6" height="10" rx="1" fill="#ceff00" opacity="0.5" />
        <rect x="11" y="10" width="6" height="15" rx="1" fill="#ceff00" opacity="0.75" />
        <rect x="19" y="5" width="6" height="20" rx="1" fill="#ceff00" />
      </svg>
    ),
    title: 'Elite Analytics',
    desc: 'Institutional-grade dashboards built for decisive action.',
  },
]

export default function SuggestionPage() {
  const containerRef = useRef<HTMLDivElement>(null)

  // Single motion value driven by GSAP ScrollTrigger (which Lenis already feeds into)
  const p = useMotionValue(0)

  useEffect(() => {
    if (!containerRef.current) return

    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => p.set(self.progress),
    })

    return () => st.kill()
  }, [p])

  // ── Scroll phases ──────────────────────────────────────────────
  // 0.00–0.22 : lock visible, "scroll to unlock" hint shown
  // 0.22–0.57 : key flies in from bottom-right
  // 0.57–0.68 : shackle lifts open
  // 0.65–0.72 : lime flash burst
  // 0.68–0.78 : lock group fades out
  // 0.76–0.90 : unlocked content fades in

  const hintOpacity   = useTransform(p, [0, 0.16, 0.26], [1, 1, 0])
  const glowOpacity   = useTransform(p, [0.22, 0.57], [0.2, 1.0])
  const glowScale     = useTransform(p, [0.22, 0.57], [0.75, 1.4])
  const keyX          = useTransform(p, [0.22, 0.57], ['180px', '0px'])
  const keyY          = useTransform(p, [0.22, 0.57], ['180px', '0px'])
  const keyRotate     = useTransform(p, [0.22, 0.57], [42, -42])
  const keyScale      = useTransform(p, [0.22, 0.57], [0.6, 1])
  const keyOpacity    = useTransform(p, [0.22, 0.29, 0.57, 0.67], [0, 1, 1, 0])
  const shackleY      = useTransform(p, [0.57, 0.68], [0, -54])
  const shackleOpacity = useTransform(p, [0.57, 0.68], [1, 0.15])
  const lockGroupOpacity = useTransform(p, [0.68, 0.78], [1, 0])
  const flashOpacity  = useTransform(p, [0.65, 0.68, 0.76], [0, 0.8, 0])
  const contentOpacity = useTransform(p, [0.76, 0.90], [0, 1])
  const contentY      = useTransform(p, [0.76, 0.90], [70, 0])

  return (
    // Tall scroll container — gives GSAP ScrollTrigger its range
    <div ref={containerRef} style={{ height: '500vh', background: '#000d38' }}>

      {/* Sticky viewport pinned while user scrolls through the 500vh */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Deep-space radial glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 85% 70% at 50% 52%, #001358 0%, #000d38 68%)',
          }}
        />

        {/* Dot grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'radial-gradient(circle, rgba(206,255,0,0.065) 1px, transparent 1px)',
            backgroundSize: '38px 38px',
          }}
        />

        {/* ── LOCK GROUP ────────────────────────────────────────── */}
        <motion.div
          style={{
            opacity: lockGroupOpacity,
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          {/* Glow halo */}
          <motion.div
            style={{
              position: 'absolute',
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(206,255,0,0.18) 0%, transparent 70%)',
              opacity: glowOpacity,
              scale: glowScale,
              pointerEvents: 'none',
            }}
          />

          {/* Lock + key wrapper */}
          <div style={{ position: 'relative', width: 100 }}>
            {/* Shackle — lifts on unlock */}
            <motion.div
              style={{ y: shackleY, opacity: shackleOpacity, display: 'flex', justifyContent: 'center' }}
            >
              <svg width="100" height="62" viewBox="0 0 100 62" fill="none">
                <path
                  d="M18 62 L18 32 Q18 4 50 4 Q82 4 82 32 L82 62"
                  stroke="#ceff00"
                  strokeWidth="9"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </motion.div>

            {/* Lock body */}
            <div style={{ marginTop: -6 }}>
              <svg width="100" height="80" viewBox="0 0 100 80" fill="none">
                <rect x="2" y="2" width="96" height="76" rx="14" fill="#000820" stroke="#ceff00" strokeWidth="3.5" />
                <circle cx="50" cy="34" r="9" fill="#ceff00" />
                <rect x="45" y="40" width="10" height="16" rx="3" fill="#ceff00" />
              </svg>
            </div>

            {/* Key — flies in from bottom-right */}
            <motion.div
              style={{
                position: 'absolute',
                top: 38,
                left: 10,
                x: keyX,
                y: keyY,
                rotate: keyRotate,
                scale: keyScale,
                opacity: keyOpacity,
                transformOrigin: '50% 50%',
              }}
            >
              <svg width="58" height="58" viewBox="0 0 58 58" fill="none">
                <circle cx="18" cy="18" r="14" fill="none" stroke="#ceff00" strokeWidth="4.5" />
                <circle cx="18" cy="18" r="5" fill="#ceff00" />
                <line x1="28" y1="28" x2="52" y2="52" stroke="#ceff00" strokeWidth="5" strokeLinecap="round" />
                <line x1="36" y1="36" x2="43" y2="29" stroke="#ceff00" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="43" y1="43" x2="50" y2="36" stroke="#ceff00" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </motion.div>
          </div>

          {/* Scroll-to-unlock hint */}
          <motion.div
            style={{
              marginTop: 80,
              opacity: hintOpacity,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: '0.68rem',
                letterSpacing: '0.4em',
                color: 'rgba(206,255,0,0.55)',
                textTransform: 'uppercase',
              }}
            >
              Scroll to Unlock
            </span>
            {[0, 0.28, 0.56].map((delay) => (
              <motion.svg
                key={delay}
                width="22"
                height="12"
                viewBox="0 0 22 12"
                fill="none"
                animate={{ opacity: [0.15, 0.9, 0.15], y: [0, 6, 0] }}
                transition={{ duration: 1.7, delay, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M2 2 L11 10 L20 2" stroke="#ceff00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            ))}
          </motion.div>
        </motion.div>

        {/* ── LIME FLASH on unlock ───────────────────────────────── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            pointerEvents: 'none',
            opacity: flashOpacity,
            background: 'radial-gradient(ellipse 55% 48% at 50% 43%, rgba(206,255,0,0.5) 0%, rgba(206,255,0,0.1) 40%, transparent 70%)',
          }}
        />

        {/* ── UNLOCKED CONTENT ──────────────────────────────────── */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 24px',
            zIndex: 10,
            opacity: contentOpacity,
            y: contentY,
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 9,
              border: '1px solid rgba(206,255,0,0.22)',
              borderRadius: 999,
              padding: '6px 22px',
              background: 'rgba(206,255,0,0.04)',
              marginBottom: 32,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#ceff00',
                display: 'inline-block',
                boxShadow: '0 0 8px #ceff00',
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: '0.62rem',
                letterSpacing: '0.36em',
                color: '#ceff00',
                textTransform: 'uppercase',
              }}
            >
              Strategic Growth Unlocked
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              marginBottom: 22,
              background: 'linear-gradient(130deg, #ffffff 0%, #ceff00 42%, #ffffff 82%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Unlock Strategic
            <br />
            Growth
          </h1>

          {/* Sub-headline */}
          <p
            style={{
              fontFamily: 'var(--font-dm)',
              fontSize: 'clamp(0.95rem, 2vw, 1.18rem)',
              color: 'rgba(255,255,255,0.5)',
              maxWidth: 510,
              lineHeight: 1.74,
              marginBottom: 48,
            }}
          >
            Not just a brokerage. A premium growth ecosystem built for modern
            investors who value strategy, insights, and results.
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 56, marginBottom: 48 }}>
            {STATS.map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontSize: '2rem',
                    fontWeight: 700,
                    color: '#ceff00',
                    lineHeight: 1,
                  }}
                >
                  {value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-dm)',
                    fontSize: '0.7rem',
                    color: 'rgba(255,255,255,0.36)',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    marginTop: 7,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>

          {/* Feature cards */}
          <div
            style={{
              display: 'flex',
              gap: 18,
              marginBottom: 48,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {FEATURES.map(({ icon, title, desc }) => (
              <div
                key={title}
                style={{
                  border: '1px solid rgba(206,255,0,0.11)',
                  borderRadius: 16,
                  padding: '26px 22px',
                  width: 215,
                  background: 'rgba(255,255,255,0.025)',
                  backdropFilter: 'blur(12px)',
                  textAlign: 'left',
                }}
              >
                <div style={{ marginBottom: 14 }}>{icon}</div>
                <div
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: '#fff',
                    marginBottom: 8,
                  }}
                >
                  {title}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-dm)',
                    fontSize: '0.76rem',
                    color: 'rgba(255,255,255,0.4)',
                    lineHeight: 1.65,
                  }}
                >
                  {desc}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(206,255,0,0.45)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: '0.76rem',
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              background: '#ceff00',
              color: '#000d38',
              border: 'none',
              borderRadius: 8,
              padding: '16px 44px',
              cursor: 'pointer',
            }}
          >
            Get Early Access
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
