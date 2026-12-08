import Image from 'next/image'
import type { Article } from '@/data/articles'

/**
 * Cover artwork for an article.
 *
 * ── Two treatments, one look ────────────────────────────────────────────────
 * The image library in `/public/images` is almost entirely transparent 3D
 * renders in the brand palette rather than photography. Stretching a cut-out
 * render to fill a card looks wrong, so `fit: 'object'` floats it, contained and
 * centred, over generated gradient-and-grid art. `fit: 'bleed'` is for the few
 * assets that are already complete compositions and fill the frame properly.
 *
 * When an article carries no cover at all, the same generated art renders on its
 * own with the category set into it. That fallback is decorative and hidden from
 * assistive technology, because the category is already announced as text on
 * every card.
 */
export default function ArticleCover({
  article,
  priority = false,
  sizes,
  /** Suppresses the hover scale, for contexts that are not inside a link. */
  still = false,
}: {
  article: Article
  priority?: boolean
  sizes?: string
  still?: boolean
}) {
  const { cover } = article
  // `priority` marks the cover as the LCP element. Next 16 recommends
  // fetchPriority/eager over `preload` for that: the <img> is already in the
  // initial HTML, and a high fetch priority stops the browser queueing it behind
  // scripts (mobile Lighthouse showed 2.2 s of image load time on the IB guide).
  const motion = still ? '' : 'transition-transform duration-700 group-hover:scale-105'

  if (cover?.fit === 'bleed') {
    return (
      <>
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes={sizes ?? '(max-width: 768px) 100vw, 33vw'}
          loading={priority ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          className={`object-cover ${motion}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent"
        />
      </>
    )
  }

  return (
    <>
      {/* Generated ground. Shared by the object treatment and the no-cover
          fallback, so an article without artwork still looks intentional. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-navy via-[#001050] to-[#000820]"
      >
        <div className="absolute inset-0 bg-grid opacity-70" />
        <div className="absolute inset-0 bg-dot" />
        <div className="absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.07] blur-3xl" />
      </div>

      {cover ? (
        <div className={`absolute inset-[12%] ${motion}`}>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes={sizes ?? '(max-width: 768px) 100vw, 33vw'}
            loading={priority ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
            className="object-contain drop-shadow-[0_0_40px_rgba(206,255,0,0.12)]"
          />
        </div>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="font-heading text-[clamp(1rem,3vw,1.9rem)] uppercase tracking-[0.3em] text-lime/25">
            {article.category}
          </span>
        </div>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-lime/0 transition-colors duration-300 group-hover:bg-lime/[0.04]"
      />
    </>
  )
}
