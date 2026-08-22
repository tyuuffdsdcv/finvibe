'use client'

import { useState, type ReactNode } from 'react'
import t from '@/data/text.json'

const a = t.articles

/**
 * Category filter plus the archive grid.
 *
 * The only client component on the archive index. The cards themselves arrive
 * already rendered from the server and are passed through as `ReactNode`, so no
 * article data, cover handling or card markup is shipped to the browser — this
 * file holds one piece of state and a list filter. Categories arrive as plain
 * strings for the same reason: nothing imports the article store here.
 *
 * Every card is present in the server-rendered HTML on first paint, because the
 * default filter shows all of them. Crawlers and AI retrieval never depend on
 * the filter running.
 */
export default function ArchiveBrowser({
  allLabel,
  categories,
  items,
}: {
  allLabel: string
  /** Category label paired with how many articles carry it. */
  categories: { label: string; count: number }[]
  items: { slug: string; category: string; card: ReactNode }[]
}) {
  const [active, setActive] = useState(allLabel)

  const visible =
    active === allLabel ? items : items.filter((item) => item.category === active)

  return (
    <>
      <div
        role="group"
        aria-label={a.archive.filterLabel}
        className="mb-8 flex flex-wrap gap-2.5"
      >
        <Chip
          label={allLabel}
          count={items.length}
          active={active === allLabel}
          onClick={() => setActive(allLabel)}
        />
        {categories.map((category) => (
          <Chip
            key={category.label}
            label={category.label}
            count={category.count}
            active={active === category.label}
            onClick={() => setActive(category.label)}
          />
        ))}
      </div>

      <p aria-live="polite" className="mb-10 font-body text-xs text-white/35">
        {a.archive.showing} {visible.length}{' '}
        {visible.length === 1 ? a.archive.article : a.archive.articles}
        {active !== allLabel && ` ${a.archive.inCategory} ${active}`}
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {visible.map((item) => (
          <div key={item.slug}>{item.card}</div>
        ))}
      </div>
    </>
  )
}

function Chip({
  label,
  count,
  active,
  onClick,
}: {
  label: string
  count: number
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 font-body text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
        active
          ? 'border-lime bg-lime text-navy'
          : 'border-white/15 text-white/50 hover:border-lime/40 hover:text-white'
      }`}
    >
      {label}
      <span className={`tabular-nums text-[10px] ${active ? 'text-navy/60' : 'text-white/30'}`}>
        {count}
      </span>
    </button>
  )
}
