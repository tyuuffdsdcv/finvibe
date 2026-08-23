'use client'

import type { NewsItem } from '@/lib/news'
import t from '@/data/text.json'
import NewsImage from './NewsImage'
import TimeAgo from './TimeAgo'

const n = t.news

/**
 * Wire story cards, in three densities.
 *
 * All three share one anchor treatment: the whole card is a single link to the
 * publisher, opened in a new tab with `noopener`, so there are never two
 * competing targets inside one card. `<article>` wraps each so every story is an
 * addressable content unit.
 *
 * The category chip and the publisher name are always both present. The chip is
 * ours (which feed the story came from); the publisher is theirs, and showing it
 * on every card is the attribution the syndication depends on.
 */

/** Category chip + publisher + timestamp, shared by all three densities. */
function Meta({
  item,
  size = 'sm',
}: {
  item: NewsItem
  size?: 'sm' | 'md'
}) {
  const chip =
    size === 'md'
      ? 'px-2.5 py-1 text-[10px]'
      : 'px-2 py-0.5 text-[9px]'

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
      <span
        className={`rounded-full border border-lime/35 font-body font-bold uppercase tracking-[0.18em] text-lime ${chip}`}
      >
        {item.category}
      </span>

      <span className="font-body text-[10px] uppercase tracking-[0.18em] text-white/45">
        {item.source}
      </span>

      <span aria-hidden="true" className="h-3 w-px bg-white/15" />

      <TimeAgo
        iso={item.pubDate}
        className="font-body text-[10px] uppercase tracking-[0.18em] text-white/40"
      />
    </div>
  )
}

const CARD_LINK =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime'

/* ── Lead story ─────────────────────────────────────────────────────────── */

/** The top story: full-bleed art with the copy sitting over a gradient scrim. */
export function LeadStory({ item }: { item: NewsItem }) {
  return (
    <article className="h-full">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative flex min-h-[24rem] flex-col overflow-hidden rounded-3xl border border-white/10 transition-colors duration-300 hover:border-lime/40 md:min-h-[30rem] ${CARD_LINK}`}
      >
        <div className="absolute inset-0">
          <NewsImage
            item={item}
            eager
            className="transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#00061c] via-[#00061c]/70 to-transparent" />
          <div className="absolute inset-0 bg-lime/0 transition-colors duration-300 group-hover:bg-lime/[0.04]" />
        </div>

        <div className="relative mt-auto flex flex-col gap-4 p-6 md:p-9">
          <Meta item={item} size="md" />

          <h3 className="font-heading text-[clamp(1.4rem,3vw,2.5rem)] uppercase leading-[1.05] tracking-tight text-white transition-colors duration-300 group-hover:text-lime">
            {item.title}
          </h3>

          {item.description && (
            <p className="max-w-2xl font-body text-sm leading-relaxed text-white/60 md:text-base">
              {item.description}
            </p>
          )}

          <span className="mt-1 inline-flex items-center gap-2 font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
            {n.labels.readArticle}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </a>
    </article>
  )
}

/* ── Grid card ──────────────────────────────────────────────────────────── */

/** Standard grid density: image band above, copy below. */
export function GridCard({ item }: { item: NewsItem }) {
  return (
    <article className="h-full">
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`sheen group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 ${CARD_LINK}`}
      >
        <div className="relative h-40 w-full shrink-0 overflow-hidden">
          <NewsImage
            item={item}
            className="transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <Meta item={item} />

          <h3 className="font-heading text-base leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-lime">
            {item.title}
          </h3>

          {item.description && (
            <p className="font-body text-[13px] leading-relaxed text-white/45">
              {item.description.slice(0, 130)}
              {item.description.length > 130 ? '…' : ''}
            </p>
          )}

          <span className="mt-auto flex items-center gap-1.5 pt-2 font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-lime">
            {n.labels.readMore}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </a>
    </article>
  )
}

/* ── Wire row ───────────────────────────────────────────────────────────── */

/**
 * The chronological list density.
 *
 * A time gutter on the left, a thumbnail on the right, and a hairline rule
 * between rows rather than a card border, so a long run of stories reads as one
 * continuous wire instead of forty separate boxes.
 */
export function WireRow({ item }: { item: NewsItem }) {
  return (
    <article>
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`group grid grid-cols-[1fr_auto] items-start gap-4 border-b border-white/[0.08] py-5 transition-colors duration-300 hover:bg-white/[0.015] sm:grid-cols-[7.5rem_1fr_auto] sm:gap-6 ${CARD_LINK}`}
      >
        {/* Time gutter. Hidden below sm, where the meta row carries it. */}
        <div className="hidden pt-0.5 sm:block">
          <TimeAgo
            iso={item.pubDate}
            className="font-body text-[10px] uppercase tracking-[0.18em] text-white/35"
          />
          <span className="mt-1.5 block font-body text-[10px] uppercase tracking-[0.18em] text-lime/60">
            {item.category}
          </span>
        </div>

        <div className="min-w-0">
          <h3 className="font-heading text-[15px] leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-lime md:text-lg">
            {item.title}
          </h3>

          {item.description && (
            <p className="mt-2 max-w-2xl font-body text-[13px] leading-relaxed text-white/40">
              {item.description.slice(0, 150)}
              {item.description.length > 150 ? '…' : ''}
            </p>
          )}

          <div className="mt-2.5 sm:hidden">
            <Meta item={item} />
          </div>

          <p className="mt-2 hidden font-body text-[10px] uppercase tracking-[0.18em] text-white/30 sm:block">
            {item.source}
          </p>
        </div>

        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-20">
          <NewsImage
            item={item}
            className="transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      </a>
    </article>
  )
}
