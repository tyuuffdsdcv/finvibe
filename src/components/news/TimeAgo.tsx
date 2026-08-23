'use client'

import { useEffect, useState } from 'react'

/**
 * Publication time for a wire story.
 *
 * ── Why this is not just `formatDistance(...)` ──────────────────────────────
 * "14 min ago" depends on the current clock, so rendering it during SSR and
 * again on hydration produces two different strings and React reports a
 * mismatch. Worse, the server's value would be frozen at build or revalidate
 * time and could read "2 hours ago" on a page served four hours later.
 *
 * So the first render is the absolute UTC time, which is identical on both
 * sides, and an effect swaps in the relative form once mounted. The `<time>`
 * element carries the machine-readable timestamp throughout, so the correct
 * value is always available to assistive technology and to crawlers regardless
 * of which label is showing.
 *
 * The relative label then re-computes on an interval, so a page left open does
 * not keep claiming a story broke a minute ago.
 */
export default function TimeAgo({
  iso,
  className = '',
}: {
  iso: string
  className?: string
}) {
  const [label, setLabel] = useState(() => absoluteUtc(iso))

  useEffect(() => {
    const update = () => setLabel(relative(iso))
    update()

    // A minute is fine: the shortest unit rendered is minutes, so anything
    // faster would repaint without changing the text.
    const timer = setInterval(update, 60_000)
    return () => clearInterval(timer)
  }, [iso])

  return (
    <time dateTime={iso} className={className}>
      {label}
    </time>
  )
}

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

/**
 * `2026-08-22T13:47:56Z` → `22 Aug, 13:47 UTC`.
 *
 * Built from UTC parts by hand rather than with `toLocaleString`, so the server
 * and the client cannot disagree over a locale or a timezone database.
 */
function absoluteUtc(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''

  const day = d.getUTCDate()
  const month = MONTHS[d.getUTCMonth()]
  const hh = String(d.getUTCHours()).padStart(2, '0')
  const mm = String(d.getUTCMinutes()).padStart(2, '0')

  return `${day} ${month}, ${hh}:${mm} UTC`
}

/** Coarse relative label. Falls back to the absolute form beyond a week. */
function relative(iso: string): string {
  const then = new Date(iso).getTime()
  if (Number.isNaN(then)) return ''

  const seconds = Math.round((Date.now() - then) / 1000)

  // A feed timestamp can sit slightly in the future when a publisher's clock
  // runs ahead. Showing "in 2 minutes" on a news wire reads as a bug, so
  // anything not yet in the past is reported as just published.
  if (seconds < 60) return 'Just now'

  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes} min ago`

  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`

  const days = Math.floor(hours / 24)
  if (days < 7) return `${days} ${days === 1 ? 'day' : 'days'} ago`

  return absoluteUtc(iso)
}
