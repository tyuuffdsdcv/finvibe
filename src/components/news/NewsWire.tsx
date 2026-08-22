'use client'

import { useMemo, useState, useTransition } from 'react'
import t from '@/data/text.json'
import type { NewsCategory, NewsItem, NewsWire as Wire } from '@/lib/news'
import { LeadStory, GridCard, WireRow } from './NewsCard'
import TimeAgo from './TimeAgo'

const n = t.news

/** Wire rows revealed initially, and added per "load more" press. */
const WIRE_PAGE = 12

/**
 * The interactive news wire.
 *
 * ── Server first, client second ─────────────────────────────────────────────
 * `initial` arrives already fetched and already rendered by the page, so the
 * headlines are in the HTML for crawlers and for first paint. This component
 * adds only the three things that genuinely need the browser: filtering by
 * market, revealing more of the wire, and re-fetching on demand. No feed
 * parsing, no aggregation and no story data fetching happens here.
 *
 * A refresh goes through `/api/news` rather than a server action because the
 * route is already the shared entry point and is cached for the same interval,
 * so a refresh that lands inside the window is nearly free.
 */
export default function NewsWire({ initial }: { initial: Wire }) {
  const [wire, setWire] = useState<Wire>(initial)
  const [category, setCategory] = useState<NewsCategory | 'All'>('All')
  const [visible, setVisible] = useState(WIRE_PAGE)
  const [refreshing, startRefresh] = useTransition()
  const [refreshFailed, setRefreshFailed] = useState(false)

  const filtered = useMemo(
    () =>
      category === 'All'
        ? wire.items
        : wire.items.filter((item) => item.category === category),
    [wire.items, category]
  )

  /** Per-category totals for the chip counts, computed once per wire. */
  const counts = useMemo(() => {
    const map = new Map<string, number>()
    wire.items.forEach((item) => {
      map.set(item.category, (map.get(item.category) ?? 0) + 1)
    })
    return map
  }, [wire.items])

  const selectCategory = (next: NewsCategory | 'All') => {
    setCategory(next)
    // A narrower filter with a carried-over offset would open mid-list, which
    // reads as missing stories rather than as a preserved scroll position.
    setVisible(WIRE_PAGE)
  }

  const refresh = () => {
    setRefreshFailed(false)
    startRefresh(async () => {
      try {
        const res = await fetch('/api/news', { cache: 'no-store' })
        if (!res.ok) throw new Error(`news endpoint responded ${res.status}`)
        const next: Wire = await res.json()
        if (!next.items?.length) throw new Error('news endpoint returned an empty wire')
        setWire(next)
        setVisible(WIRE_PAGE)
      } catch {
        // The wire already on screen is still valid, so it stays. Only the
        // notice changes, which is why this does not clear `wire`.
        setRefreshFailed(true)
      }
    })
  }

  const lead: NewsItem | undefined = filtered[0]
  const bento = filtered.slice(1, 3)
  const grid = filtered.slice(3, 9)
  const rest = filtered.slice(9)
  const shown = rest.slice(0, visible)

  const total = filtered.length

  return (
    <>
      {/* ── Filters ── */}
      <section aria-labelledby="news-filter-heading" className="relative bg-navy">
        <h2 id="news-filter-heading" className="sr-only">
          {n.filters.label}
        </h2>

        {/* `top-20` clears the fixed header. */}
        <div className="sticky top-20 z-20 border-b border-white/[0.08] bg-navy/92 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-6 py-4 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-24">
            <div
              role="group"
              aria-label={n.filters.label}
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0"
            >
              <Chip
                label={n.filters.all}
                count={wire.items.length}
                active={category === 'All'}
                onClick={() => selectCategory('All')}
              />
              {wire.categories.map((entry) => (
                <Chip
                  key={entry}
                  label={entry}
                  count={counts.get(entry) ?? 0}
                  active={category === entry}
                  onClick={() => selectCategory(entry)}
                />
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <p className="font-body text-[10px] uppercase tracking-[0.18em] text-white/35">
                {n.hero.updatedLabel}{' '}
                <TimeAgo iso={wire.fetchedAt} className="text-white/55" />
              </p>

              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 font-body text-[10px] uppercase tracking-[0.18em] text-white/60 transition-colors duration-300 hover:border-lime/50 hover:text-lime disabled:cursor-wait disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className={`h-3 w-3 ${refreshing ? 'animate-spin' : ''}`}
                >
                  <path
                    d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9"
                    strokeLinecap="round"
                  />
                  <path d="M13.5 1.5V4.5H10.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {n.hero.refresh}
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 pt-8 md:px-12 lg:px-24">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p aria-live="polite" className="font-body text-xs text-white/35">
              {n.labels.showing} {total}{' '}
              {total === 1 ? n.labels.headline : n.labels.headlines}
              {category !== 'All' && ` · ${category}`}
            </p>

            {wire.unavailable.length > 0 && (
              <p className="font-body text-xs text-amber-300/60">{n.labels.partial}</p>
            )}

            {refreshFailed && (
              <p role="status" className="font-body text-xs text-amber-300/60">
                Refresh failed. Showing the last wire that loaded.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── Nothing in this filter ── */}
      {total === 0 && (
        <section className="bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-12 lg:px-24">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-16 text-center">
              <p className="font-body text-sm text-white/50">{n.labels.emptyFilter}</p>
            </div>
          </div>
        </section>
      )}

      {/* ── Lead + first pair ── */}
      {lead && (
        <section aria-labelledby="news-lead-heading" className="relative bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-10 md:px-12 md:pb-20 lg:px-24">
            <div className="mb-8 flex items-center gap-3">
              <div className="h-px w-6 bg-lime" />
              <h2
                id="news-lead-heading"
                className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70"
              >
                {n.lead.eyebrow}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="lg:col-span-7 lg:row-span-2">
                <LeadStory item={lead} />
              </div>
              {bento.map((item) => (
                <div key={item.id} className="lg:col-span-5">
                  <GridCard item={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Headline grid ── */}
      {grid.length > 0 && (
        <section aria-labelledby="news-grid-heading" className="relative bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-16 md:px-12 md:pb-20 lg:px-24">
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                  {n.grid.eyebrow}
                </p>
              </div>
              <h2
                id="news-grid-heading"
                className="font-heading text-[clamp(1.5rem,3vw,2.5rem)] uppercase leading-none tracking-tight text-white"
              >
                {n.grid.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {grid.map((item) => (
                <GridCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── The full wire ── */}
      {rest.length > 0 && (
        <section aria-labelledby="news-wire-heading" className="relative bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
            <div className="mb-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                  {n.wire.eyebrow}
                </p>
              </div>
              <h2
                id="news-wire-heading"
                className="font-heading text-[clamp(1.5rem,3vw,2.5rem)] uppercase leading-none tracking-tight text-white"
              >
                {n.wire.heading}
              </h2>
            </div>

            <div className="border-t border-white/[0.08]">
              {shown.map((item) => (
                <WireRow key={item.id} item={item} />
              ))}
            </div>

            {visible < rest.length && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + WIRE_PAGE)}
                className="group mt-10 inline-flex items-center gap-2 border border-white/20 px-7 py-3.5 font-heading text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-lime/60 hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                {n.wire.showMore}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </button>
            )}

            <p className="mt-10 max-w-2xl font-body text-xs leading-relaxed text-white/30">
              {n.labels.externalNote}
            </p>
          </div>
        </section>
      )}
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
      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-body text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
        active
          ? 'border-lime bg-lime text-navy'
          : 'border-white/15 text-white/50 hover:border-lime/40 hover:text-white'
      }`}
    >
      {label}
      <span
        className={`tabular-nums text-[10px] ${active ? 'text-navy/60' : 'text-white/30'}`}
      >
        {count}
      </span>
    </button>
  )
}
