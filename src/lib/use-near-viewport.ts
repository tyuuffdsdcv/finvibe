'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Returns a ref and a flag that turns true (once, permanently) when the
 * element comes within `rootMargin` of the viewport.
 *
 * Used to defer heavy, below-the-fold WebGL scenes (Three.js is ~530 KB of
 * JavaScript plus a long WebGL start-up task) until the visitor scrolls near
 * them, so they no longer compete with the first paint and first input. The
 * generous margin means the scene is normally running before it scrolls into
 * view, so nothing visibly changes.
 */
export function useNearViewport<T extends Element>(rootMargin = '800px 0px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    if (near) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near, rootMargin])

  return [ref, near] as const
}
