'use client'

import { useState } from 'react'
import type { NewsItem } from '@/lib/news'

/**
 * Thumbnail for a wire story.
 *
 * Deliberately a plain `<img>` rather than `next/image`: these are third-party
 * URLs from eight different publishers, and routing them through the optimiser
 * would mean maintaining a `remotePatterns` allowlist that silently breaks a
 * card the day a publisher moves its CDN. `next/config.ts` documents that every
 * `next/image` src in this codebase is local, and this keeps that true.
 *
 * When a feed carries no artwork, or the URL 404s after the fact, the frame
 * falls back to branded placeholder art built from the `.bg-grid` / `.bg-dot`
 * utilities with the market category set into it. The fallback is decorative
 * and hidden from assistive technology, because the category is already
 * announced as text on the card.
 */
export default function NewsImage({
  item,
  className = '',
  eager = false,
}: {
  item: NewsItem
  className?: string
  /** Set on the lead story, whose image is above the fold. */
  eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(item.image) && !failed

  return (
    <>
      {showImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      )}

      {!showImage && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-navy via-[#001050] to-[#000820]"
        >
          <div className="absolute inset-0 bg-grid opacity-70" />
          <div className="absolute inset-0 bg-dot" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-heading text-[clamp(0.85rem,2.4vw,1.6rem)] uppercase tracking-[0.32em] text-lime/25">
              {item.category}
            </span>
          </div>
        </div>
      )}
    </>
  )
}
