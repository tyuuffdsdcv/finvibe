'use client'
import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll({ children }: { children: ReactNode }) {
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

    // The LockGate splash holds `body { overflow: hidden }` until it is
    // dismissed, so the browser's own scroll-to-hash is dropped for visitors
    // arriving at a `/#section` link from another route. The gate fires this
    // once it opens; scrolling goes through Lenis rather than
    // `scrollIntoView` so its internal position stays in sync.
    const applyHash = () => {
      const { hash } = window.location
      if (hash.length < 2) return

      let target: Element | null = null
      try {
        target = document.querySelector(hash)
      } catch {
        return // not a usable selector, e.g. "#123"
      }

      if (target) lenis.scrollTo(target as HTMLElement, { immediate: true })
    }

    window.addEventListener('lockgate:open', applyHash)

    return () => {
      window.removeEventListener('lockgate:open', applyHash)
      gsap.ticker.remove(rafFn)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
