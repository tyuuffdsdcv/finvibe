'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  HASH_DESTINATION_EVENT,
  type HashDestination,
} from '@/lib/hash-destination'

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
  const routeChangeRef = useRef<(() => void) | null>(null)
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
    // Fragment links render with `scroll={false}` (see `NavLink` and
    // `lib/hash-destination.ts`), so the router never scrolls for them and this
    // is the only thing that does. Every destination therefore starts from a
    // page mounted at the top, with GSAP's pins built against a normal layout.
    //
    // One scroll still cannot land it. The home page keeps growing after mount:
    // GSAP inserts the pin-spacer for the `Markets` horizontal track, media and
    // fonts resolve, and the document goes from ~12800px to ~13900px. A section
    // moves down with it while the scroll position stays put, so the visitor
    // ends up above the section — and on the home page the splash holds
    // `body { overflow: hidden }` throughout, discarding scrolls entirely until
    // it lifts.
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

    /**
     * Take a destination and start holding it.
     *
     * A destination announced by a click usually names a section of a page that
     * has not mounted yet, so an unresolvable target is remembered rather than
     * dropped: the route arrival below re-arms it once the section exists.
     */
    const arm = (requested?: string) => {
      const hash = requested ?? readHash() ?? pendingHash
      if (!hash) return

      pendingHash = hash
      if (!resolve(hash)) return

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

    /** Re-apply whatever the URL, or a still-pending click, already asked for. */
    const armFromUrl = () => arm()

    /**
     * A route arrival. The URL is authoritative here, so a hash-less arrival
     * also cancels a destination the visitor has navigated away from.
     */
    const onRouteChange = () => {
      const hash = readHash()
      if (hash) arm(hash)
      else release()
    }
    routeChangeRef.current = onRouteChange

    /**
     * A fragment link was clicked. The URL has not been rewritten yet, so the
     * destination is taken from the click itself.
     *
     * Acting immediately matters only for a same-page fragment: that has no
     * route arrival to react to, and `history.pushState` fires no `hashchange`.
     * A destination on another page is only remembered — arming against a
     * same-named section of the page being left would scroll the wrong page.
     */
    const onDestination = (event: Event) => {
      const { path, hash } = (event as CustomEvent<HashDestination>).detail

      if (path === window.location.pathname) {
        arm(hash)
        return
      }

      pendingHash = hash

      // `scroll={false}` means the router leaves the offset alone, so a click
      // from far down a page — the footer, most of all — would mount the
      // incoming page already scrolled deep. That is precisely what took the
      // home page down: GSAP builds the pinned Markets track and the
      // CircuitSection triggers on mount, and doing that below an as-yet
      // unbuilt pin sends ScrollTrigger into a nested refresh of a
      // half-initialised trigger. The page must arrive at the top; this runs
      // during the click, before the navigation commits.
      // Through Lenis, not `window.scrollTo` alone: Lenis drives the scroll
      // position from its own rAF loop, so a native call is written straight
      // back over on the next tick and the page arrives deep after all. The
      // native call still follows, to cover the frame before Lenis ticks.
      lenis.scrollTo(0, { immediate: true })
      window.scrollTo(0, 0)
    }

    // The home page holds the splash over a page that is still settling, so the
    // destination is applied again once the gate lifts.
    window.addEventListener('lockgate:open', armFromUrl)
    // Browser history moves between fragments, which are not route changes.
    window.addEventListener('hashchange', armFromUrl)
    window.addEventListener(HASH_DESTINATION_EVENT, onDestination)

    return () => {
      routeChangeRef.current = null
      window.removeEventListener('lockgate:open', armFromUrl)
      window.removeEventListener('hashchange', armFromUrl)
      window.removeEventListener(HASH_DESTINATION_EVENT, onDestination)
      release()
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  // Every App Router navigation, including the first render — the point at
  // which a cross-page destination's section finally exists to scroll to.
  useEffect(() => {
    routeChangeRef.current?.()
  }, [pathname])

  return <>{children}</>
}
