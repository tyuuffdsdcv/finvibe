'use client'
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  NAV_DESTINATION_EVENT,
  type NavDestination,
} from '@/lib/nav-destination'
import { endFirstLoad } from '@/lib/section-setup'

gsap.registerPlugin(ScrollTrigger)

/**
 * `useLayoutEffect` on the client, a no-op on the server.
 *
 * The arrival reset below has to run in the commit phase, and React warns
 * about `useLayoutEffect` in components it also renders on the server.
 */
const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect

/**
 * Holding the page back until a fragment destination has been applied.
 *
 * The incoming page has to mount at the top: GSAP builds the pinned Markets
 * track and the CircuitSection triggers in passive effects, and building them
 * below an as-yet-unbuilt pin is what used to crash the home page outright. But
 * passive effects run *after* the first paint, so the top of the page — the
 * hero — is on screen for the frames between mounting and the scroll. That is
 * the "went back to the homepage, then jumped" flash.
 *
 * So the page is held invisible from the arrival commit, before that first
 * paint, until the destination has actually been applied. `visibility`, not
 * `display`, so every layout measurement GSAP and Lenis take stays valid; and
 * `main`/`footer` rather than everything, so the fixed header does not blink.
 * What shows underneath for those frames is `body`'s own navy.
 *
 * It is a hold, not a delay: it ends on the first alignment, or when the
 * destination is released. Nothing is timed.
 */
const HOLD_STYLE_ID = 'finvibe-nav-hold'

function holdPage() {
  if (document.getElementById(HOLD_STYLE_ID)) return
  const style = document.createElement('style')
  style.id = HOLD_STYLE_ID
  style.textContent = 'main,footer{visibility:hidden!important}'
  document.head.appendChild(style)
}

function revealPage() {
  document.getElementById(HOLD_STYLE_ID)?.remove()
}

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
  /** Lenis owns the scroll position, so the arrival reset has to go through it. */
  const lenisRef = useRef<Lenis | null>(null)
  /** Set by a navigation-link click that leaves the current page. */
  const resetOnArrivalRef = useRef(false)
  const pathname = usePathname()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Native scrolling for visitors who asked the OS to reduce motion.
      smoothWheel: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })

    lenis.on('scroll', ScrollTrigger.update)
    lenisRef.current = lenis

    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    // ── Fragment navigation (`/#markets`, `/#accounts`, `/#why`, `/#faq`, … ) ──
    //
    // Navigation links render with `scroll={false}` (see `NavLink` and
    // `lib/nav-destination.ts`), so the router never scrolls for them and this
    // is the only thing that does. Every destination therefore starts from a
    // page placed at the top by the arrival reset below, with GSAP's pins built
    // against a normal layout.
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
      // Never leave the page held back by a destination no longer being sought.
      revealPage()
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
          // The visitor is now where they asked to be; later corrections keep
          // the section pinned to the top and are not visible as movement.
          revealPage()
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
      if (!resolve(hash)) {
        // Not on this page — either it is still arriving, in which case the
        // route change re-arms, or the fragment names nothing at all.
        if (readHash() === hash) revealPage()
        return
      }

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
     * same-named section of the page being left would scroll the wrong page,
     * and moving the page being left is exactly the jump this used to cause.
     */
    const onDestination = (event: Event) => {
      const { path, hash } = (event as CustomEvent<NavDestination>).detail

      if (path === window.location.pathname) {
        if (hash) arm(hash)
        return
      }

      pendingHash = hash
      // Nothing moves here. The page being left stays exactly where the visitor
      // put it; the incoming page is placed on arrival, by the layout effect.
      resetOnArrivalRef.current = true
    }

    // The home page holds the splash over a page that is still settling, so the
    // destination is applied again once the gate lifts.
    window.addEventListener('lockgate:open', armFromUrl)
    // Browser history moves between fragments, which are not route changes.
    window.addEventListener('hashchange', armFromUrl)
    window.addEventListener(NAV_DESTINATION_EVENT, onDestination)

    return () => {
      routeChangeRef.current = null
      lenisRef.current = null
      window.removeEventListener('lockgate:open', armFromUrl)
      window.removeEventListener('hashchange', armFromUrl)
      window.removeEventListener(NAV_DESTINATION_EVENT, onDestination)
      release()
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  // Place the incoming page, on the commit that swaps it in.
  //
  // Layout effects run once the DOM has been replaced but *before the browser
  // paints*, and before every passive effect in the tree — including the
  // `useEffect` calls in which `Markets`, `Pricing`, `CircuitSection` and
  // `WhyFinVibe` build their ScrollTriggers. So the reset is both invisible, no
  // frame is ever painted of a page sitting at an offset it did not choose, and
  // early enough that GSAP measures a page that starts at the top.
  //
  // Doing this on the click instead is what made navigation look wrong: the
  // page being left jumped to its own top and stayed on screen that way for the
  // few hundred milliseconds the next route took to arrive.
  //
  // Only a navigation-link click arms it, so Back and Forward are untouched and
  // keep the browser's own scroll restoration.
  useIsomorphicLayoutEffect(() => {
    if (!resetOnArrivalRef.current) return
    resetOnArrivalRef.current = false

    // Through Lenis as well as natively: Lenis drives the scroll position from
    // its own rAF loop, so a native call alone is written straight back over on
    // the next tick and the page ends up deep after all.
    lenisRef.current?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)

    // A fragment was asked for, so the top of this page is not the destination.
    // Keep it off screen until the scroll below has been applied.
    if (window.location.hash.length > 1) holdPage()
  }, [pathname])

  // Every App Router navigation, including the first render — the point at
  // which a cross-page destination's section finally exists to scroll to.
  useEffect(() => {
    // Child effects run first, so the first page's sections are queued by now.
    endFirstLoad()
    routeChangeRef.current?.()
  }, [pathname])

  return <>{children}</>
}
