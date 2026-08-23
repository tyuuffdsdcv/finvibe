'use client'
import { useState, useEffect, useLayoutEffect, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import t from '@/data/text.json'
import {
  CONTENT_ATTRIBUTE,
  OVERLAY_ATTRIBUTE,
  clearSplashSkipStyle,
  enteredOnHomepage,
  hasSeenSplash,
  markSplashSeen,
  splashCompletedInThisDocument,
} from '@/lib/splash-session'

const lg = t.lockGate

type Phase = 'locked' | 'turning' | 'open'

/**
 * `useLayoutEffect` on the client, a no-op on the server.
 *
 * The session check has to run in the commit phase — see where it is used.
 */
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Should the gate be skipped outright, before it renders anything?
 *
 * True when the visitor did not enter the site here — they came in on another
 * route and clicked through — or when they have already opened the gate earlier
 * in this document. Both answers are available during render; the session check
 * is not, so it is handled separately on mount.
 */
const skipGate = () => !enteredOnHomepage() || splashCompletedInThisDocument()

/** Spread onto each gate layer; the pre-paint stylesheet targets these. */
const OVERLAY_MARKER = { [OVERLAY_ATTRIBUTE]: '' }
const CONTENT_MARKER = { [CONTENT_ATTRIBUTE]: '' }

const ORBS = [
  { id: 0,  x: 5,  y: 10, size: 3, delay: 0,   dur: 4   },
  { id: 1,  x: 18, y: 65, size: 5, delay: 0.7, dur: 5.5 },
  { id: 2,  x: 32, y: 25, size: 2, delay: 1.2, dur: 3.8 },
  { id: 3,  x: 75, y: 80, size: 4, delay: 0.3, dur: 6   },
  { id: 4,  x: 88, y: 20, size: 3, delay: 1.8, dur: 4.5 },
  { id: 5,  x: 60, y: 90, size: 2, delay: 0.9, dur: 5   },
  { id: 6,  x: 45, y:  5, size: 5, delay: 2.1, dur: 4   },
  { id: 7,  x: 12, y: 88, size: 3, delay: 0.4, dur: 6.5 },
  { id: 8,  x: 92, y: 55, size: 4, delay: 1.5, dur: 4.2 },
  { id: 9,  x: 68, y: 40, size: 2, delay: 2.8, dur: 5.8 },
  { id: 10, x: 38, y: 72, size: 3, delay: 0.6, dur: 3.5 },
  { id: 11, x: 82, y: 85, size: 5, delay: 1.1, dur: 5.2 },
  { id: 12, x: 55, y: 30, size: 2, delay: 3.0, dur: 4.8 },
  { id: 13, x: 25, y: 45, size: 4, delay: 0.2, dur: 6.2 },
  { id: 14, x: 70, y: 15, size: 3, delay: 2.4, dur: 3.9 },
  { id: 15, x: 95, y: 75, size: 2, delay: 1.7, dur: 5.5 },
  { id: 16, x: 48, y: 55, size: 5, delay: 0.8, dur: 4.1 },
  { id: 17, x: 15, y: 35, size: 3, delay: 2.2, dur: 5.9 },
]

// Props come from the module-level ORBS constant and never change, so memo
// prevents all 18 orbs re-rendering on every mousemove-driven proximity update.
const Orb = memo(function Orb({ x, y, size, delay, dur }: { x: number; y: number; size: number; delay: number; dur: number }) {
  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #ceff00 0%, transparent 70%)',
        pointerEvents: 'none',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.7, 0], y: [0, -(18 + size * 4), 0], scale: [0.8, 1.3, 0.8] }}
      transition={{ duration: dur, repeat: Infinity, delay, ease: 'easeInOut' }}
    />
  )
})

function LockSVG({ phase, proximity }: { phase: Phase; proximity: number }) {
  const isUnlocking = phase === 'turning'
  const g = proximity

  return (
    <div style={{ position: 'relative', width: 180, height: 250, cursor: 'inherit' }}>
      {/* Outer rotating halos */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: -52, borderRadius: '50%',
          border: `1px dashed rgba(206,255,0,${0.07 + g * 0.28})`,
          pointerEvents: 'none',
        }}
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: -80, borderRadius: '50%',
          border: `1px dotted rgba(206,255,0,${0.04 + g * 0.16})`,
          pointerEvents: 'none',
        }}
      />
      {/* Third ring, fast */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: -28, borderRadius: '50%',
          border: `0.5px solid rgba(206,255,0,${0.03 + g * 0.12})`,
          pointerEvents: 'none',
        }}
      />

      {/* Keyhole area glow halo (soft bloom behind SVG) */}
      <div style={{
        position: 'absolute',
        left: '50%', top: '60%',
        transform: 'translate(-50%,-50%)',
        width: 140, height: 140,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(206,255,0,${0.06 + g * 0.22}) 0%, transparent 70%)`,
        pointerEvents: 'none',
        transition: 'background 0.15s',
      }} />

      <motion.svg
        viewBox="0 0 180 250"
        width={180}
        height={250}
        style={{ display: 'block', overflow: 'visible' }}
        animate={isUnlocking ? { x: [0, -5, 5, -4, 4, -2, 2, 0] } : {}}
        transition={{ duration: 0.45 }}
      >
        <defs>
          <filter id="lg-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation={2 + g * 10} result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="lg-flash" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="20" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <radialGradient id="lg-body" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor={`rgba(206,255,0,${0.06 + g * 0.1})`} />
            <stop offset="100%" stopColor="#000d38" />
          </radialGradient>
          <radialGradient id="lg-kh" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={`rgba(206,255,0,${0.45 + g * 0.55})`} />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        {/* ── Shackle ── */}
        <motion.g
          animate={isUnlocking ? { y: -28, opacity: 0 } : { y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Shackle outer stroke */}
          <path
            d="M48,100 L48,58 A42,42 0 0,1 132,58 L132,100"
            fill="none"
            stroke={`rgba(206,255,0,${0.5 + g * 0.5})`}
            strokeWidth="11"
            strokeLinecap="round"
            filter="url(#lg-glow)"
          />
          {/* Shackle inner highlight */}
          <path
            d="M48,100 L48,58 A42,42 0 0,1 132,58 L132,100"
            fill="none"
            stroke={`rgba(255,255,255,${0.08 + g * 0.15})`}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>

        {/* ── Lock body ── */}
        <rect x="14" y="94" width="152" height="138" rx="20" fill="url(#lg-body)" />
        <rect
          x="14" y="94" width="152" height="138" rx="20" fill="none"
          stroke={`rgba(206,255,0,${0.28 + g * 0.72})`}
          strokeWidth="1.5"
          filter={g > 0.35 ? 'url(#lg-glow)' : undefined}
        />

        {/* Top inner accent */}
        <line x1="32" y1="106" x2="148" y2="106" stroke="rgba(206,255,0,0.1)" strokeWidth="1" />

        {/* ── Circuit traces ── */}
        <polyline points="14,118 32,118 32,132 14,132" fill="none" stroke="rgba(206,255,0,0.18)" strokeWidth="0.8" />
        <circle cx="32" cy="125" r="2.2" fill={`rgba(206,255,0,${0.25 + g * 0.45})`} />
        <polyline points="166,118 148,118 148,132 166,132" fill="none" stroke="rgba(206,255,0,0.18)" strokeWidth="0.8" />
        <circle cx="148" cy="125" r="2.2" fill={`rgba(206,255,0,${0.25 + g * 0.45})`} />

        {/* Bottom circuit trace */}
        <polyline points="14,198 32,198 32,212 14,212" fill="none" stroke="rgba(206,255,0,0.12)" strokeWidth="0.8" />
        <polyline points="166,198 148,198 148,212 166,212" fill="none" stroke="rgba(206,255,0,0.12)" strokeWidth="0.8" />

        {/* Horizontal mid-line */}
        <line x1="32" y1="218" x2="148" y2="218" stroke="rgba(206,255,0,0.08)" strokeWidth="0.8" />

        {/* ── Keyhole glow halo ── */}
        <ellipse cx="90" cy="158" rx="36" ry="36" fill="url(#lg-kh)" />

        {/* ── Keyhole circle ── */}
        <circle
          cx="90" cy="150" r="18"
          fill="rgba(0,13,56,0.92)"
          stroke={`rgba(206,255,0,${0.4 + g * 0.6})`}
          strokeWidth="2"
          filter={g > 0.25 ? 'url(#lg-glow)' : undefined}
        />
        <circle cx="90" cy="150" r="10" fill={`rgba(206,255,0,${0.08 + g * 0.55})`} />

        {/* Keyhole slot */}
        <path
          d="M85,162 L85,186 Q85,190 90,190 Q95,190 95,186 L95,162 Z"
          fill={`rgba(206,255,0,${0.38 + g * 0.62})`}
          filter={g > 0.4 ? 'url(#lg-glow)' : undefined}
        />

        {/* ── Corner bolt rivets ── */}
        {([[30, 108], [150, 108], [30, 222], [150, 222]] as [number, number][]).map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.8" fill={`rgba(206,255,0,${0.2 + g * 0.3})`} />
        ))}

        {/* ── Unlock flash burst ── */}
        {isUnlocking && (
          <motion.circle
            cx="90" cy="150" r="4"
            fill="rgba(206,255,0,1)"
            filter="url(#lg-flash)"
            initial={{ r: 4, opacity: 1 }}
            animate={{ r: 120, opacity: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          />
        )}
      </motion.svg>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

export default function LockGate({ children }: { children: React.ReactNode }) {
  // The gate starts open — never rendered, not even for the one commit it would
  // take to animate away — unless this really is an arrival at the home page.
  // Both checks are safe during render: on the server, and while hydrating, they
  // agree with the markup the server sent.
  const [phase, setPhase] = useState<Phase>(() =>
    skipGate() ? 'open' : 'locked'
  )
  /** True when the splash is being skipped, so nothing of it is shown. */
  const [bypassed, setBypassed] = useState(skipGate)
  const [proximity, setProximity] = useState(0)
  const lockWrapRef = useRef<HTMLDivElement>(null)
  const phaseRef = useRef<Phase>('locked')

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  // The reload case: a new document, so the module flag above is false and the
  // server has already sent the gate's markup. Storage is the only record that
  // this session finished the splash, and it cannot be read while rendering
  // without disagreeing with that markup — so it is read here instead.
  //
  // A layout effect, not a passive one: it runs once the DOM is in place but
  // *before the browser paints*. The stylesheet rule keyed on the root element
  // keeps the gate off that first paint; this is what tells React, so the
  // scroll lock is never applied and `lockgate:open` still fires.
  useIsomorphicLayoutEffect(() => {
    // Anything render could answer has already been answered above; only a
    // fresh document that would otherwise show the gate needs the storage one.
    if (!skipGate() && hasSeenSplash()) {
      setBypassed(true)
      setPhase('open')
      return
    }
    // The gate is going to play. React owns its visibility from here, so a
    // pre-paint rule written from since-cleared session state must not linger
    // and hide it.
    clearSplashSkipStyle()
  }, [])

  // Lock scroll while gate is active
  useEffect(() => {
    if (phase !== 'open') {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [phase])

  // The router applies a fragment once, before this page's effects run and
  // long before the gate is dismissed, so anyone arriving at `/#markets`,
  // `/#accounts`, `/#why` or `/#faq` from another route has that scroll
  // discarded — the body is locked here, and GSAP has yet to insert the
  // pin-spacers that decide where those sections actually sit. Announce the
  // open so `SmoothScroll`, which owns the Lenis instance, can re-apply it
  // against the settled layout.
  useEffect(() => {
    if (phase !== 'open') return
    // Recorded only for a splash the visitor actually completed: never while it
    // is turning, so an abandoned visit still gets it next time, and never when
    // the gate was skipped, so arriving from another route does not spend the
    // session's one showing.
    if (!bypassed) markSplashSeen()
    window.dispatchEvent(new Event('lockgate:open'))
  }, [phase, bypassed])

  const handleUnlock = useCallback(() => {
    if (phaseRef.current !== 'locked') return
    setPhase('turning')
    setTimeout(() => setPhase('open'), 2600)
  }, [])

  useEffect(() => {
    // Pointer events fire faster than the display refreshes, and each one used
    // to trigger a forced layout (getBoundingClientRect) plus a re-render that
    // re-rasterises the SVG glow filter. Coalescing to one update per animation
    // frame produces identical visuals — the screen cannot repaint more often —
    // while capping that work at the frame rate.
    let frame = 0
    let latest: MouseEvent | null = null

    const update = () => {
      frame = 0
      const e = latest
      latest = null
      if (!e || !lockWrapRef.current) return
      const r = lockWrapRef.current.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy)
      const prox = Math.max(0, 1 - dist / 260)
      setProximity(prox)
    }

    const onMove = (e: MouseEvent) => {
      latest = e
      if (!frame) frame = requestAnimationFrame(update)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div style={{ position: 'relative' }}>
      {/* ── Page content (hidden until open) ── */}
      <motion.div
        {...CONTENT_MARKER}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'open' ? 1 : 0 }}
        // The reveal keeps its timing; a skipped gate has nothing to reveal, so
        // the page is simply there.
        transition={bypassed ? { duration: 0 } : { duration: 1.1, delay: 0.5 }}
        style={{ pointerEvents: phase === 'open' ? 'auto' : 'none' }}
      >
        {children}
      </motion.div>

      {/* ── Left curtain ── */}
      <AnimatePresence>
        {phase !== 'open' && (
          <motion.div
            key="cl"
            {...OVERLAY_MARKER}
            exit={{ x: '-100%' }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.12 }}
            style={{
              position: 'fixed', top: 0, left: 0, bottom: 0, right: '50%',
              background: '#000d38',
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(206,255,0,0.055) 1px, transparent 0)',
              backgroundSize: '26px 26px',
              zIndex: 100,
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Right curtain ── */}
      <AnimatePresence>
        {phase !== 'open' && (
          <motion.div
            key="cr"
            {...OVERLAY_MARKER}
            exit={{ x: '100%' }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.12 }}
            style={{
              position: 'fixed', top: 0, right: 0, bottom: 0, left: '50%',
              background: '#000d38',
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(206,255,0,0.055) 1px, transparent 0)',
              backgroundSize: '26px 26px',
              zIndex: 100,
            }}
          />
        )}
      </AnimatePresence>

      {/* ── Lock UI overlay ── */}
      <AnimatePresence>
        {phase !== 'open' && (
          <motion.div
            key="lock-ui"
            {...OVERLAY_MARKER}
            exit={{ opacity: 0, scale: 1.06, filter: 'blur(22px)' }}
            transition={{ duration: 0.65 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 150,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              pointerEvents: phase === 'turning' ? 'none' : 'auto',
              overflow: 'hidden',
            }}
          >
            {/* Floating orbs */}
            {ORBS.map(o => <Orb key={o.id} {...o} />)}

            {/* Spotlight behind lock */}
            <div style={{
              position: 'absolute',
              width: 720, height: 720, borderRadius: '50%',
              background: `radial-gradient(circle, rgba(206,255,0,${0.03 + proximity * 0.13}) 0%, transparent 58%)`,
              pointerEvents: 'none',
              transition: 'background 0.1s',
            }} />

            {/* ── Headline ── */}
            <motion.div
              initial={{ opacity: 0, y: -44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ textAlign: 'center', marginBottom: 56, position: 'relative', zIndex: 2 }}
            >
              <motion.div
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 3.2, repeat: Infinity }}
                style={{
                  fontFamily: 'var(--font-dm), DM Sans, sans-serif',
                  fontSize: 11, letterSpacing: '0.4em',
                  color: 'rgba(206,255,0,0.7)',
                  textTransform: 'uppercase',
                  marginBottom: 18,
                }}
              >
                {lg.brand}
              </motion.div>

              <div style={{
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(44px, 5.5vw, 82px)',
                letterSpacing: '-0.025em',
                lineHeight: 1,
                backgroundImage: `linear-gradient(135deg, #ffffff 0%, #ceff00 ${38 + proximity * 24}%, #ffffff 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                transition: 'background-image 0.1s',
              }}>
                {lg.headline}
              </div>

              <div style={{
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontWeight: 600,
                fontSize: 'clamp(13px, 1.8vw, 22px)',
                letterSpacing: '0.25em',
                color: `rgba(255,255,255,${0.4 + proximity * 0.4})`,
                textTransform: 'uppercase',
                marginTop: 12,
                transition: 'color 0.1s',
              }}>
                {lg.subheadline}
              </div>
            </motion.div>

            {/* ── Lock ── */}
            <motion.div
              ref={lockWrapRef}
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.55, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
              onClick={handleUnlock}
              style={{ position: 'relative', zIndex: 2, cursor: 'inherit' }}
            >
              <LockSVG phase={phase} proximity={proximity} />
            </motion.div>

            {/* ── Hint text ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              style={{ marginTop: 48, position: 'relative', zIndex: 2 }}
            >
              <motion.p
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2.8, repeat: Infinity }}
                style={{
                  fontFamily: 'var(--font-dm), DM Sans, sans-serif',
                  fontSize: 11, letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.45)',
                }}
              >
                {phase === 'turning'
                  ? lg.hints.turning
                  : proximity > 0.55
                  ? lg.hints.near
                  : lg.hints.default}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── "UNLOCKED" flash that plays when curtains open ── */}
      <AnimatePresence>
        {phase === 'turning' && (
          <motion.div
            key="unlocked-flash"
            {...OVERLAY_MARKER}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 2.4, times: [0, 0.18, 0.62, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 160,
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              pointerEvents: 'none',
            }}
          >
            <motion.div
              initial={{ scale: 0.85, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              style={{
                textAlign: 'center',
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontWeight: 800,
                fontSize: 'clamp(48px, 7vw, 100px)',
                letterSpacing: '-0.02em',
                lineHeight: 0.95,
                backgroundImage: 'linear-gradient(135deg, #ceff00 0%, #ffffff 45%, #ceff00 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 48px rgba(206,255,0,0.6))',
              }}
            >
              {lg.unlocked.headline}
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2, times: [0, 0.25, 0.65, 1], delay: 0.2 }}
              style={{
                fontFamily: 'var(--font-syne), Syne, sans-serif',
                fontWeight: 600,
                fontSize: 'clamp(12px, 1.6vw, 20px)',
                letterSpacing: '0.3em',
                color: 'rgba(255,255,255,0.7)',
                textTransform: 'uppercase',
                marginTop: 14,
              }}
            >
              {lg.unlocked.subheadline}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Full-screen radial flash on unlock ── */}
      <AnimatePresence>
        {phase === 'turning' && (
          <motion.div
            key="flash-bg"
            {...OVERLAY_MARKER}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.55, 0] }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 155, pointerEvents: 'none',
              background: 'radial-gradient(circle at 50% 50%, rgba(206,255,0,0.45) 0%, transparent 55%)',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
