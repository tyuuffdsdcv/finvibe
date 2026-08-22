'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import t from '@/data/text.json'
import {
  FAQ_ITEMS,
  buildFaqSearchIndex,
  getFaqsByTopic,
  type FaqItem,
} from '@/data/faqs'
import FaqItemRow from './FaqItemRow'

const f = t.faqs

/** Display number for an item, in overall page order: `01` … `15`. */
const DISPLAY_INDEX = new Map<string, string>()
getFaqsByTopic()
  .flatMap((group) => group.items)
  .forEach((item, i) => {
    DISPLAY_INDEX.set(item.id, String(i + 1).padStart(2, '0'))
  })

/** Topic label by id, for the badge shown on search results. */
const TOPIC_LABEL = new Map(
  getFaqsByTopic().map(({ topic }) => [topic.id, topic.label] as const)
)

/**
 * Search haystacks, built once at module scope.
 *
 * Fifteen entries would be trivial to index per keystroke, but doing it here
 * means the cost stays constant as the FAQ grows, and it keeps the filter in the
 * render path down to a substring test.
 */
const SEARCH_INDEX = new Map(
  FAQ_ITEMS.map((item) => [item.id, buildFaqSearchIndex(item)] as const)
)

/**
 * The FAQ reading surface: search, topic rail and the question list.
 *
 * ── Why one component owns all of this ──────────────────────────────────────
 * Search, open/closed state and the rail's active topic are the same
 * conversation. A search has to be able to expand every match at once; clearing
 * it has to collapse them again; a `/faqs#slug` deep link has to open one
 * specific answer and scroll to it. Splitting those across components would
 * mean lifting the state here anyway.
 *
 * ── What ships to the browser ───────────────────────────────────────────────
 * The store is a compile-time constant, so the questions and answers are in the
 * server-rendered HTML on first paint with every panel collapsed. Crawlers and
 * AI retrieval read the answers without running the filter, and `FAQPage`
 * structured data is emitted from the same source on the page itself.
 */
export default function FaqBrowser() {
  const groups = useMemo(() => getFaqsByTopic(), [])

  const [query, setQuery] = useState('')
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())
  const [activeTopic, setActiveTopic] = useState<string>(groups[0]?.topic.id ?? '')

  const inputRef = useRef<HTMLInputElement>(null)
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})

  const trimmed = query.trim().toLowerCase()
  const searching = trimmed.length > 0

  const matches: FaqItem[] = useMemo(() => {
    if (!searching) return []
    return FAQ_ITEMS.filter((item) => SEARCH_INDEX.get(item.id)?.includes(trimmed))
  }, [searching, trimmed])

  const toggle = useCallback((id: string) => {
    setOpenIds((previous) => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  /* ── Deep links ──────────────────────────────────────────────────────────
     `/faqs#minimum-deposit` should arrive with that answer already open, and
     `/faqs#faq-search` (the hero's call to action) should put the cursor in the
     field. Both are handled on mount and on subsequent hash changes, because
     an in-page anchor click fires `hashchange` without remounting. */
  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace('#', '')
      if (!id) return

      if (id === 'faq-search') {
        inputRef.current?.focus()
        return
      }

      if (!FAQ_ITEMS.some((item) => item.id === id)) return

      setOpenIds((previous) => new Set(previous).add(id))
      // The row is collapsed at this point, so its final offset is not known
      // until the panel has expanded. One frame is enough for that layout pass.
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start' })
      })
    }

    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  /* ── Rail highlighting ───────────────────────────────────────────────────
     Marks whichever topic heading last crossed the upper third of the viewport.
     Disabled while searching, since the topic sections are not on screen. */
  useEffect(() => {
    if (searching) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (visible?.target.id) setActiveTopic(visible.target.id.replace('topic-', ''))
      },
      // A band across the upper portion of the viewport, so the rail updates as
      // a heading arrives rather than when it is already halfway up the screen.
      { rootMargin: '-140px 0px -55% 0px', threshold: 0 }
    )

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [searching])

  /** A new search opens every hit; clearing the box collapses everything. */
  const onQueryChange = (value: string) => {
    setQuery(value)
    const next = value.trim().toLowerCase()
    if (!next) {
      setOpenIds(new Set())
      return
    }
    setOpenIds(
      new Set(
        FAQ_ITEMS.filter((item) => SEARCH_INDEX.get(item.id)?.includes(next)).map(
          (item) => item.id
        )
      )
    )
  }

  const clearSearch = () => {
    setQuery('')
    setOpenIds(new Set())
    inputRef.current?.focus()
  }

  return (
    <section aria-labelledby="faq-browser-heading" className="relative bg-navy">
      <h2 id="faq-browser-heading" className="sr-only">
        Frequently asked questions, by topic
      </h2>

      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-[15rem_1fr]">
          {/* ── Topic rail (desktop) ──
              The <nav> is a grid item and keeps the default `align-self:
              stretch`, so its box spans the full height of the questions
              column. That is what gives the sticky child room to travel: a
              `h-fit` nav would collapse and the rail would stop at the top.
              The inner element caps its own height and scrolls internally, so
              the rail cannot outgrow the viewport and clip its last topic. */}
          <nav aria-label="FAQ topics" className="hidden lg:block">
            <div className="no-scrollbar sticky top-32 max-h-[calc(100vh-10rem)] overflow-y-auto pb-10">
              <p className="mb-6 font-body text-[10px] uppercase tracking-[0.3em] text-white/30">
                {f.rail.heading}
              </p>

              <ol className={searching ? 'opacity-35 transition-opacity duration-300' : 'transition-opacity duration-300'}>
                {groups.map(({ topic, items }) => {
                  const isActive = !searching && activeTopic === topic.id
                  return (
                    <li key={topic.id}>
                      <a
                        href={`#topic-${topic.id}`}
                        aria-current={isActive ? 'true' : undefined}
                        className={`flex items-baseline gap-3 border-l py-3 pl-4 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                          isActive
                            ? 'border-lime text-lime'
                            : 'border-white/10 text-white/45 hover:border-lime/40 hover:text-white'
                        }`}
                      >
                        <span aria-hidden="true" className="font-heading text-[10px] tabular-nums opacity-60">
                          {topic.index}
                        </span>
                        <span className="font-body text-[13px] leading-snug">
                          {topic.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="ml-auto font-body text-[10px] tabular-nums opacity-40"
                        >
                          {items.length}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ol>

              {searching && (
                <p className="mt-6 border-l border-lime/30 pl-4 font-body text-[11px] leading-relaxed text-white/40">
                  Browsing by topic resumes when you clear the search.
                </p>
              )}
            </div>
          </nav>

          {/* ── Search + questions ── */}
          <div className="min-w-0">
            {/* Search field.
                Deliberately not sticky: it sits once at the top of the question
                column and scrolls away with the rest of the page. A white field
                rather than a transparent one, which matches the header and the
                footer (both white) and reads as an input on sight instead of as
                another hairline row in a navy stack. `scroll-mt-28` keeps the
                `#faq-search` jump clear of the fixed header. */}
            <div id="faq-search" className="mb-10 scroll-mt-28">
              <label htmlFor="faq-search-input" className="sr-only">
                {f.search.label}
              </label>

              <div className="flex items-center gap-3 rounded-full border border-transparent bg-white px-5 py-3.5 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)] transition-colors duration-300 focus-within:border-lime">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  className="h-4 w-4 shrink-0 text-navy/40"
                >
                  <circle cx="8.5" cy="8.5" r="5.5" />
                  <path d="M12.8 12.8 17 17" strokeLinecap="round" />
                </svg>

                <input
                  ref={inputRef}
                  id="faq-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => onQueryChange(event.target.value)}
                  placeholder={f.search.placeholder}
                  autoComplete="off"
                  className="w-full min-w-0 bg-transparent font-body text-sm text-navy outline-none placeholder:text-navy/35 md:text-base"
                />

                {searching && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="shrink-0 rounded-full border border-navy/15 px-3 py-1 font-body text-[10px] uppercase tracking-[0.18em] text-navy/55 transition-colors duration-300 hover:border-navy hover:text-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
                  >
                    {f.search.clear}
                  </button>
                )}
              </div>
            </div>

            {/* Result count. Always mounted so the live region is not
                announced as newly inserted content on every keystroke. */}
            <p aria-live="polite" className="mb-8 font-body text-xs text-white/35">
              {searching
                ? `${matches.length} ${matches.length === 1 ? 'answer' : 'answers'} matching “${query.trim()}”`
                : `${FAQ_ITEMS.length} answers across ${groups.length} topics`}
            </p>

            {searching ? (
              <SearchResults matches={matches} openIds={openIds} onToggle={toggle} query={query} />
            ) : (
              <div className="pb-24 md:pb-32">
                {groups.map(({ topic, items }) => (
                  <section
                    key={topic.id}
                    id={`topic-${topic.id}`}
                    ref={(el) => {
                      sectionRefs.current[topic.id] = el
                    }}
                    aria-labelledby={`topic-heading-${topic.id}`}
                    className="scroll-mt-32 pt-4 first:pt-0"
                  >
                    <div className="mb-2 mt-14 flex items-baseline gap-4 first:mt-0">
                      <span
                        aria-hidden="true"
                        className="font-heading text-xs tabular-nums text-lime/50"
                      >
                        {topic.index}
                      </span>
                      <h3
                        id={`topic-heading-${topic.id}`}
                        className="font-heading text-[clamp(1.35rem,2.6vw,2.1rem)] uppercase leading-none tracking-tight text-white"
                      >
                        {topic.label}
                      </h3>
                    </div>

                    <p className="mb-6 max-w-2xl pl-8 font-body text-sm leading-relaxed text-white/40">
                      {topic.blurb}
                    </p>

                    <div className="border-t border-white/[0.08]">
                      {items.map((item) => (
                        <FaqItemRow
                          key={item.id}
                          item={item}
                          index={DISPLAY_INDEX.get(item.id) ?? ''}
                          open={openIds.has(item.id)}
                          onToggle={() => toggle(item.id)}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Flat, topic-tagged result list, shown in place of the grouped sections. */
function SearchResults({
  matches,
  openIds,
  onToggle,
  query,
}: {
  matches: FaqItem[]
  openIds: Set<string>
  onToggle: (id: string) => void
  query: string
}) {
  if (matches.length === 0) {
    return (
      <div className="pb-24 md:pb-32">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-12 text-center md:px-10 md:py-16">
          <p className="font-heading text-[clamp(1.2rem,2.4vw,1.75rem)] uppercase tracking-tight text-white">
            {f.search.emptyHeading}
          </p>
          <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-white/50">
            {f.search.emptyBody}
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 bg-lime px-6 py-3 font-heading text-[11px] uppercase tracking-[0.2em] text-navy transition-colors duration-300 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
          >
            {f.cta.primary}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-24 md:pb-32">
      <div className="mb-2 flex items-baseline gap-4">
        <h3 className="font-heading text-[clamp(1.35rem,2.6vw,2.1rem)] uppercase leading-none tracking-tight text-white">
          {f.search.resultsHeading}
        </h3>
      </div>

      <div className="mt-6 border-t border-white/[0.08]">
        {matches.map((item) => (
          <FaqItemRow
            key={item.id}
            item={item}
            index={DISPLAY_INDEX.get(item.id) ?? ''}
            open={openIds.has(item.id)}
            onToggle={() => onToggle(item.id)}
            query={query}
            topicLabel={TOPIC_LABEL.get(item.topic)}
          />
        ))}
      </div>
    </div>
  )
}
