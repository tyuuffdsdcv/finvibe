import { slugifyHeading, type ArticleBlock } from '@/data/articles'

/**
 * Renders an article body from its block list.
 *
 * ── Why blocks rather than markdown or HTML ─────────────────────────────────
 * A closed set of block types means every element that can appear in an article
 * has a designed treatment here, and nothing arbitrary can be injected into the
 * page from the store. The `switch` is exhaustive over `ArticleBlock`, so adding
 * a block type to `src/data/articles.ts` produces a type error here until it has
 * been given a look, rather than silently rendering nothing.
 *
 * `h2` ids come from `slugifyHeading`, the same function the contents rail uses,
 * so the two cannot disagree about where a link points.
 *
 * A Server Component: the body ships as HTML with no hydration cost, which is
 * what search engines and AI retrieval read.
 */
export default function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  // The drop cap belongs on the article's opening paragraph, not on the first
  // paragraph of every section, and CSS `:first-of-type` cannot express that
  // once headings interleave with the prose. Resolved up front rather than with
  // a counter mutated inside the map, because reassigning during render is not
  // safe under the React Compiler.
  const firstParagraph = blocks.findIndex((block) => block.type === 'p')

  return (
    <div className="max-w-[46rem]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2
                key={i}
                id={slugifyHeading(block.text)}
                className="mb-5 mt-14 scroll-mt-28 font-heading text-[clamp(1.3rem,2.4vw,1.9rem)] uppercase leading-tight tracking-tight text-white first:mt-0"
              >
                {block.text}
              </h2>
            )

          case 'p':
            return (
              <p
                key={i}
                className={`mb-6 font-body text-[15px] leading-[1.75] text-white/65 md:text-base md:leading-[1.8] ${
                  i === firstParagraph ? 'dropcap text-white/75' : ''
                }`}
              >
                {block.text}
              </p>
            )

          case 'list':
            return (
              <ul key={i} className="mb-8 space-y-3 border-l border-lime/25 pl-6">
                {block.items.map((entry) => (
                  <li
                    key={entry}
                    className="font-body text-[15px] leading-relaxed text-white/60"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            )

          case 'quote':
            return (
              <blockquote
                key={i}
                className="my-10 border-l-2 border-lime pl-6 md:pl-8"
              >
                <p className="font-heading text-[clamp(1.1rem,2.2vw,1.6rem)] leading-snug tracking-tight text-white">
                  {block.text}
                </p>
              </blockquote>
            )

          case 'callout':
            return (
              <aside
                key={i}
                className="my-10 rounded-2xl border border-lime/20 bg-lime/[0.035] px-6 py-6 md:px-8"
              >
                <p className="mb-2.5 font-body text-[10px] font-bold uppercase tracking-[0.24em] text-lime">
                  {block.title}
                </p>
                <p className="font-body text-[15px] leading-relaxed text-white/65">
                  {block.text}
                </p>
              </aside>
            )

          case 'stats':
            return (
              <dl
                key={i}
                className="my-10 grid grid-cols-2 gap-x-6 gap-y-8 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-8 sm:grid-cols-4 md:px-8"
              >
                {block.items.map((stat) => (
                  <div key={stat.label}>
                    <dd className="font-heading text-2xl leading-none tracking-tight text-lime md:text-3xl">
                      {stat.value}
                    </dd>
                    <dt className="mt-2 font-body text-[10px] uppercase leading-snug tracking-[0.18em] text-white/40">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>
            )
        }
      })}
    </div>
  )
}
