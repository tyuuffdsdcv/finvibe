'use client'

import { useEffect, useState } from 'react'
import t from '@/data/text.json'

const a = t.articles

/**
 * Sticky contents rail for an article page.
 *
 * Sections arrive already derived on the server from the article's `h2` blocks,
 * so no article data reaches the browser — only a list of ids and labels.
 *
 * The active entry is whichever heading most recently crossed the upper band of
 * the viewport, which is the same `IntersectionObserver` approach the FAQ topic
 * rail uses. Falling back to the first section means the rail is never blank
 * while the reader is still above the first heading.
 *
 * Hidden below `xl`: there is no column to put it in at narrower widths, and a
 * collapsed contents list stacked above the prose competes with the takeaways
 * block that is already there.
 */
export default function ArticleContents({
  sections,
}: {
  sections: { id: string; text: string }[]
}) {
  const [active, setActive] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0]
        if (visible?.target.id) setActive(visible.target.id)
      },
      { rootMargin: '-120px 0px -65% 0px', threshold: 0 }
    )

    sections.forEach((section) => {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  if (sections.length < 3) return null

  return (
    <nav aria-label={a.detail.contents} className="hidden xl:block">
      <div className="sticky top-32">
        <p className="mb-5 font-body text-[10px] uppercase tracking-[0.3em] text-white/30">
          {a.detail.contents}
        </p>

        <ol>
          {sections.map((section) => {
            const isActive = active === section.id
            return (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block border-l py-2.5 pl-4 font-body text-[12px] leading-snug transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${
                    isActive
                      ? 'border-lime text-lime'
                      : 'border-white/10 text-white/40 hover:border-lime/40 hover:text-white'
                  }`}
                >
                  {section.text}
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
