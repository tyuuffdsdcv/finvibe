import type { NewsItem } from '@/lib/news'

/**
 * Headline ticker.
 *
 * A single strip of the most recent headlines, scrolling continuously and
 * pausing on hover so a headline can actually be read and clicked.
 *
 * ── How the loop works ──────────────────────────────────────────────────────
 * The list is rendered twice inside a track that translates by exactly -50%.
 * At the end of the animation the second copy sits precisely where the first
 * started, so the restart is invisible — the same technique the home page
 * ticker uses. The duplicate is `aria-hidden`, because it is the same content
 * and a screen reader should not read every headline twice.
 *
 * Rendered on the server: it is presentational and its content never changes
 * after the wire is fetched, so there is nothing here worth hydrating.
 */
export default function NewsTicker({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null

  const strip = items.slice(0, 14)

  return (
    <div className="marquee-wrap relative border-y border-white/[0.08] bg-[#00061c]/60">
      {/* Live indicator, pinned over the strip. */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 flex h-full items-center gap-2 bg-gradient-to-r from-[#00061c] via-[#00061c] to-transparent pl-6 pr-10 md:pl-12 lg:pl-24">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime" />
        </span>
        <span className="font-body text-[10px] font-bold uppercase tracking-[0.24em] text-lime">
          Live
        </span>
      </div>

      <div className="mask-fade-x overflow-hidden py-3.5">
        <div className="animate-marquee flex w-max items-center">
          <TickerRun items={strip} />
          <TickerRun items={strip} duplicate />
        </div>
      </div>
    </div>
  )
}

function TickerRun({
  items,
  duplicate = false,
}: {
  items: NewsItem[]
  duplicate?: boolean
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className="flex w-max items-center"
    >
      {items.map((item, i) => (
        <li key={`${item.id}-${i}`} className="flex items-center">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            className="group flex items-center gap-2.5 whitespace-nowrap px-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            <span className="font-body text-[10px] uppercase tracking-[0.2em] text-lime/70">
              {item.category}
            </span>
            <span className="font-body text-[13px] text-white/70 transition-colors duration-300 group-hover:text-white">
              {item.title}
            </span>
          </a>
          <span aria-hidden="true" className="h-3 w-px bg-white/12" />
        </li>
      ))}
    </ul>
  )
}
