'use client'

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import type { FaqItem } from '@/data/faqs'
import Highlight from './Highlight'

/**
 * One question row.
 *
 * A disclosure, not a link: the question is a `<button>` carrying
 * `aria-expanded` and `aria-controls`, and the answer panel is a labelled
 * region. That pairing is what lets a screen reader announce the state instead
 * of leaving the user to guess whether anything happened.
 *
 * The row itself owns no state. `open` and `onToggle` come from `FaqBrowser`,
 * which needs central control so that a search can expand every match at once
 * and a `/faqs#slug` deep link can open a specific answer on arrival.
 *
 * `id` is set on the wrapper rather than the button so a fragment jump lands
 * above the question rather than scrolling it under the fixed header.
 */
export default function FaqItemRow({
  item,
  index,
  open,
  onToggle,
  query = '',
  topicLabel,
}: {
  item: FaqItem
  /** Display number, already formatted (`01`, `02`, …). */
  index: string
  open: boolean
  onToggle: () => void
  /** Active search term, for match highlighting. Empty while browsing. */
  query?: string
  /** Shown only in search results, where topic sections are not rendered. */
  topicLabel?: string
}) {
  const panelId = `faq-panel-${item.id}`
  const buttonId = `faq-button-${item.id}`

  return (
    <div
      id={item.id}
      className={`group scroll-mt-32 border-b border-white/[0.08] transition-colors duration-300 ${
        open ? 'bg-white/[0.015]' : 'hover:bg-white/[0.012]'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="grid w-full grid-cols-[2.25rem_1fr_2rem] items-start gap-3 px-1 py-7 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:grid-cols-[3rem_1fr_2.5rem] md:gap-6 md:py-8"
        >
          <span
            aria-hidden="true"
            className={`pt-1 font-heading text-sm tabular-nums transition-colors duration-300 md:text-base ${
              open ? 'text-lime' : 'text-white/25 group-hover:text-lime/50'
            }`}
          >
            {index}
          </span>

          <span>
            {topicLabel && (
              <span className="mb-2 block font-body text-[10px] uppercase tracking-[0.22em] text-lime/60">
                {topicLabel}
              </span>
            )}
            {/* Question text stays white in every state.
                Lime is reserved for the topic section headings, which sit
                directly above these rows — colouring an open question lime made
                it read as another heading. The open state is carried instead by
                the index numeral, the ring turning from + to ×, and the answer
                itself appearing. Hover is lime only while the pointer is on the
                row, which is too transient to be mistaken for a heading. */}
            <span className="block font-heading text-[clamp(1.05rem,1.9vw,1.5rem)] uppercase leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-lime">
              <Highlight text={item.q} query={query} />
            </span>
          </span>

          {/* Plus that becomes a cross. Two bars, one rotated, so the
              transition is a single transform rather than an icon swap. */}
          <span
            aria-hidden="true"
            className={`relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 md:h-10 md:w-10 ${
              open
                ? 'border-lime bg-lime/10'
                : 'border-white/15 group-hover:border-lime/50'
            }`}
          >
            <span
              className={`absolute h-px w-3.5 transition-colors duration-300 ${
                open ? 'bg-lime' : 'bg-white/60'
              }`}
            />
            <span
              className={`absolute h-px w-3.5 transition-all duration-300 ${
                open ? 'rotate-0 bg-lime opacity-0' : 'rotate-90 bg-white/60'
              }`}
            />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
            className="overflow-hidden"
          >
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="grid grid-cols-[2.25rem_1fr] gap-3 pb-9 md:grid-cols-[3rem_1fr] md:gap-6"
            >
              <div aria-hidden="true" />

              <div className="border-l border-lime/25 pl-5 md:pl-6">
                <p className="max-w-3xl font-body text-sm leading-relaxed text-white/65 md:text-base">
                  <Highlight text={item.a} query={query} />
                </p>

                {item.links && item.links.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {item.links.map((link) => (
                      <li key={`${link.href}-${link.label}`}>
                        <FaqAnswerLink href={link.href} label={link.label} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/**
 * A contextual link under an answer.
 *
 * The client portal is a separate deployment, so those two destinations are
 * always external anchors and are marked as such; everything else routes
 * internally through `next/link`.
 */
function FaqAnswerLink({ href, label }: { href: string; label: string }) {
  const isExternal = href.startsWith('http')

  const className =
    'group/link inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-1.5 font-body text-[11px] uppercase tracking-[0.14em] text-white/55 transition-colors duration-300 hover:border-lime/50 hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime'

  const arrow = (
    <span
      aria-hidden="true"
      className="transition-transform duration-300 group-hover/link:translate-x-0.5"
    >
      →
    </span>
  )

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
        {arrow}
      </a>
    )
  }

  return (
    <Link href={href} className={className}>
      {label}
      {arrow}
    </Link>
  )
}
