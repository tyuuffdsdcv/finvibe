import Image from 'next/image'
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

          case 'image':
            return (
              <figure key={i} className="my-12">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/[0.08]">
                  {block.fit === 'object' ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-br from-navy via-[#001050] to-[#000820]"
                      >
                        <div className="absolute inset-0 bg-grid opacity-60" />
                        <div className="absolute left-1/2 top-1/2 h-[70%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.10] blur-[70px]" />
                      </div>
                      <Image
                        src={block.src}
                        alt={block.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 46rem"
                        className="object-contain p-8 md:p-12 drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                      />
                    </>
                  ) : (
                    <>
                      <Image
                        src={block.src}
                        alt={block.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 46rem"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
                      />
                    </>
                  )}
                </div>
                {block.caption && (
                  <figcaption className="mt-3 font-body text-[11px] uppercase tracking-[0.18em] text-white/35">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )

          case 'cards':
            return (
              <div key={i} className="my-10 grid gap-4 sm:grid-cols-2">
                {block.items.map((card, n) => (
                  <div
                    key={card.title}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors duration-300 hover:border-lime/30"
                  >
                    <span className="font-heading text-[11px] tracking-[0.2em] text-lime">
                      {String(n + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-3 font-heading text-lg uppercase leading-tight tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 font-body text-[14px] leading-relaxed text-white/55">
                      {card.text}
                    </p>
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-12 -right-12 h-28 w-28 rounded-full bg-lime/[0.06] blur-2xl transition-opacity duration-300 group-hover:bg-lime/[0.12]"
                    />
                  </div>
                ))}
              </div>
            )

          case 'steps':
            return (
              <ol key={i} className="relative my-10 space-y-7 pl-14">
                <span
                  aria-hidden="true"
                  className="absolute bottom-5 left-[19px] top-5 w-px bg-gradient-to-b from-lime/60 via-lime/20 to-transparent"
                />
                {block.items.map((step, n) => (
                  <li key={step.title} className="relative">
                    <span className="absolute -left-14 top-0 grid h-10 w-10 place-items-center rounded-full border border-lime/40 bg-navy font-heading text-sm text-lime shadow-[0_0_24px_rgba(206,255,0,0.15)]">
                      {n + 1}
                    </span>
                    <h3 className="pt-2 font-heading text-base uppercase tracking-tight text-white md:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 font-body text-[14px] leading-relaxed text-white/55 md:text-[15px]">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            )

          case 'dosdonts':
            return (
              <div key={i} className="my-10 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-lime/25 bg-lime/[0.03] p-6">
                  <p className="mb-4 font-body text-[10px] font-bold uppercase tracking-[0.24em] text-lime">
                    {block.doTitle ?? 'Always'}
                  </p>
                  <ul className="space-y-3">
                    {block.dos.map((entry) => (
                      <li key={entry} className="flex gap-3 font-body text-[14px] leading-relaxed text-white/65">
                        <span aria-hidden="true" className="mt-0.5 text-lime">✓</span>
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-rose-400/25 bg-rose-400/[0.03] p-6">
                  <p className="mb-4 font-body text-[10px] font-bold uppercase tracking-[0.24em] text-rose-300">
                    {block.dontTitle ?? 'Never'}
                  </p>
                  <ul className="space-y-3">
                    {block.donts.map((entry) => (
                      <li key={entry} className="flex gap-3 font-body text-[14px] leading-relaxed text-white/65">
                        <span aria-hidden="true" className="mt-0.5 text-rose-300">✕</span>
                        {entry}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )

          case 'table':
            return (
              <figure key={i} className="my-10">
                <div className="overflow-x-auto rounded-2xl border border-white/[0.08]">
                  <table className="w-full min-w-[34rem] border-collapse text-left font-body text-[14px]">
                    <thead>
                      <tr className="bg-white/[0.04]">
                        {block.head.map((cell, c) => (
                          <th
                            key={cell}
                            scope="col"
                            className={`px-5 py-4 font-heading text-[11px] uppercase tracking-[0.16em] ${c === 0 ? 'text-white/45' : 'text-lime'}`}
                          >
                            {cell}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row.join('|')} className="border-t border-white/[0.06]">
                          {row.map((cell, c) =>
                            c === 0 ? (
                              <th key={c} scope="row" className="px-5 py-4 font-semibold text-white">
                                {cell}
                              </th>
                            ) : (
                              <td key={c} className="px-5 py-4 leading-relaxed text-white/60">
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {block.caption && (
                  <figcaption className="mt-3 font-body text-[11px] uppercase tracking-[0.18em] text-white/35">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            )

          case 'faq':
            return (
              <div key={i} className="my-10 divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
                {block.items.map((item) => (
                  <details key={item.q} className="group px-6 py-5 md:px-8">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-heading text-[15px] tracking-tight text-white marker:hidden md:text-base [&::-webkit-details-marker]:hidden">
                      <h3>{item.q}</h3>
                      <span
                        aria-hidden="true"
                        className="mt-0.5 shrink-0 text-xl leading-none text-lime transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-[14px] leading-relaxed text-white/60 md:text-[15px]">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            )
        }
      })}
    </div>
  )
}
