'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Frames the target must hold still before the destination counts as reached. */
const STABLE_FRAMES = 5

/** Hard cap on re-alignments, so a never-settling layout cannot loop forever. */
const MAX_ALIGNMENTS = 90

/**
 * Upper bound on how long one destination stays armed.
 *
 * This is a guard, not the mechanism: alignment is driven by measuring the
 * target and by `ResizeObserver` / ScrollTrigger refresh events. It only stops
 * a page that never stops moving from holding the visitor in place forever.
 */
const SETTLE_WINDOW_MS = 4000

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const armRef = useRef<(() => void) | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    // ── Fragment navigation (`/#markets`, `/#accounts`, `/#why`, `/#faq`, … ) ──
    //
    // The App Router applies a fragment exactly once, from `componentDidMount`
    // in its layout-router, and it lands accurately — measured on a real click
    // from /blog, the router put `#accounts` flush against the viewport top.
    // The fragment is never lost: `location.hash` still reads `#accounts` when
    // the gate opens. What breaks is the *page underneath it*.
    //
    // After that single scroll the home page keeps growing: GSAP inserts the
    // pin-spacer for the `Markets` horizontal track, media and fonts resolve,
    // and the document goes from ~12800px to ~13500px. `#accounts` moves down
    // with it while the scroll position stays where the router left it, so the
    // visitor ends up above the section — and the further the layout is from
    // settled when the splash lifts, the further off they land.
    //
    // So a destination is held until the layout stops moving, rather than
    // applied at one instant. It is re-applied whenever the document resizes or
    // ScrollTrigger refreshes, and released the moment the visitor scrolls for
    // themselves. Scrolling goes through Lenis rather than `scrollIntoView` so
    // its internal position stays in sync.

    /** The requested destination, held explicitly until it is reached or released. */
    let pendingHash: string | null = null
    let frame = 0
    let observer: ResizeObserver | null = null
    let alignments = 0
    let deadline = 0

    const readHash = () => {
      const { hash } = window.location
      return hash.length > 1 ? hash : null
    }

    const resolve = (hash: string) => {
      try {
        const el = document.querySelector(hash)
        return el instanceof HTMLElement ? el : null
      } catch {
        return null // not a usable selector, e.g. "#123"
      }
    }

    const release = () => {
      pendingHash = null
      if (frame) {
        cancelAnimationFrame(frame)
        frame = 0
      }
      observer?.disconnect()
      observer = null
      ScrollTrigger.removeEventListener('refresh', align)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      window.removeEventListener('keydown', release)
    }

    /**
     * Hold the target against the viewport top until its offset stops changing.
     * Stays armed once stable, so a later shift is corrected too.
     */
    function align() {
      if (frame) cancelAnimationFrame(frame)
      let lastTop = Number.NaN
      let stable = 0

      const step = () => {
        frame = 0
        if (!pendingHash) return

        const el = resolve(pendingHash)
        if (!el) return release()
        if (performance.now() > deadline || alignments >= MAX_ALIGNMENTS) return release()

        const top = Math.round(el.getBoundingClientRect().top + lenis.animatedScroll)
        if (top === lastTop) {
          if (++stable >= STABLE_FRAMES) return // settled — wait for the next shift
        } else {
          stable = 0
          lastTop = top
          alignments += 1
          // Lenis caches the document height on a 250ms-debounced observer and
          // clamps `scrollTo` against it, so re-measure before every jump.
          lenis.resize()
          lenis.scrollTo(el, { immediate: true })
        }
        frame = requestAnimationFrame(step)
      }

      frame = requestAnimationFrame(step)
    }

    const arm = () => {
      const hash = readHash() ?? pendingHash
      if (!hash || !resolve(hash)) return

      pendingHash = hash
      deadline = performance.now() + SETTLE_WINDOW_MS
      alignments = 0

      if (!observer) {
        observer = new ResizeObserver(align)
        observer.observe(document.documentElement)
        ScrollTrigger.addEventListener('refresh', align)
        // Any real scrolling intent wins over the pending destination.
        window.addEventListener('wheel', release, { passive: true })
        window.addEventListener('touchstart', release, { passive: true })
        window.addEventListener('keydown', release)
      }

      // Build the pin-spacers before measuring; afterwards alignment reacts to
      // ScrollTrigger's own refreshes instead of forcing more.
      ScrollTrigger.refresh()
      align()
    }

    armRef.current = arm

    // The home page holds the splash over a page that is still settling, so the
    // destination is applied again once the gate lifts.
    window.addEventListener('lockgate:open', arm)
    window.addEventListener('hashchange', arm)

    return () => {
      armRef.current = null
      window.removeEventListener('lockgate:open', arm)
      window.removeEventListener('hashchange', arm)
      release()
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  // Every App Router navigation, including the first render. The router applies
  // a fragment once, in its layout phase, before the incoming page's effects
  // have built their pinned sections — so each arrival re-arms the destination.
  useEffect(() => {
    armRef.current?.()
  }, [pathname])

  return <>{children}</>
}
