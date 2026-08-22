'use client'

import { useEffect, useRef, useState } from 'react'
import t from '@/data/text.json'

const a = t.articles

/**
 * Reading progress bar for an article page.
 *
 * Measures how far through the article element the viewport has travelled,
 * rather than how far down the document, so the bar reaches 100% at the end of
 * the prose instead of at the end of the footer.
 *
 * ── Scroll cost ─────────────────────────────────────────────────────────────
 * The listener is passive and coalesces to one state update per animation frame,
 * so a fast scroll cannot queue a re-render per scroll event. That pattern is
 * already used for the same reason in `LockGate`.
 *
 * Rendered as a `<progress>`-style bar with an explicit `role`, so the value is
 * available to assistive technology rather than being a purely visual flourish.
 */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const [percent, setPercent] = useState(0)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    const target = document.getElementById(targetId)
    if (!target) return

    const measure = () => {
      frame.current = null

      const rect = target.getBoundingClientRect()
      // Distance the article's top edge has travelled past the viewport top,
      // over the distance it can travel before its bottom edge arrives there.
      const travelled = -rect.top
      const distance = rect.height - window.innerHeight

      if (distance <= 0) {
        setPercent(rect.bottom <= window.innerHeight ? 100 : 0)
        return
      }

      const ratio = (travelled / distance) * 100
      setPercent(Math.min(100, Math.max(0, Math.round(ratio))))
    }

    const onScroll = () => {
      if (frame.current !== null) return
      frame.current = requestAnimationFrame(measure)
    }

    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [targetId])

  return (
    <div
      // `top-[4.25rem]` sits the bar directly under the fixed header, which is
      // itself z-50, so this stays just beneath it.
      className="fixed inset-x-0 top-[4.25rem] z-40 h-0.5 bg-white/[0.06]"
      role="progressbar"
      aria-label={a.detail.progressLabel}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-lime transition-[width] duration-100 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}
