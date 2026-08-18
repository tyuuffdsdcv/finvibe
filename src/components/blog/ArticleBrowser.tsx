'use client'

import { useState, type ReactNode } from 'react'

/**
 * Category filter plus the article grid.
 *
 * The only client component on the blog. The cards themselves arrive already
 * rendered on the server and are passed through as `ReactNode`, so no article
 * data, image handling or card markup is shipped to the browser — this file
 * holds one piece of state and a list filter, nothing else. Categories arrive
 * as plain strings for the same reason: nothing imports the article store here.
 *
 * Every card is present in the server-rendered HTML on first paint, because the
 * default filter shows all of them. Crawlers and AI retrieval never depend on
 * the filter running.
 */
export default function ArticleBrowser({
  allLabel,
  categories,
  items,
}: {
  allLabel: string
  categories: string[]
  items: { slug: string; category: string; card: ReactNode }[]
}) {
  const [active, setActive] = useState(allLabel)

  const filters = [allLabel, ...categories]
  const visible =
    active === allLabel ? items : items.filter((item) => item.category === active)

  return (
    <>
      <div
        role="group"
        aria-label="Filter insights by category"
        className="mb-10 flex flex-wrap gap-2.5 md:mb-12"
      >
        {filters.map((filter) => {
          const isActive = filter === active
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`rounded-full border px-4 py-2 font-body text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                isActive
                  ? 'border-lime bg-lime text-navy'
                  : 'border-white/15 text-white/50 hover:border-lime/40 hover:text-white'
              }`}
            >
              {filter}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="mb-8 font-body text-xs text-white/35">
        Showing {visible.length} {visible.length === 1 ? 'article' : 'articles'}
        {active !== allLabel && ` in ${active}`}
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {visible.map((item) => (
          <div key={item.slug}>{item.card}</div>
        ))}
      </div>
    </>
  )
}
