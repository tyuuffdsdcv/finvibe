import Link from 'next/link'
import { getReadingMinutes, type Article } from '@/data/articles'
import ArticleCover from './ArticleCover'
import ArticleMeta from './ArticleMeta'

/**
 * One entry in the archive grid.
 *
 * The whole card is a single link, so there is never more than one target
 * competing inside it, and `<article>` makes each entry an addressable content
 * unit. Card styling follows the site's card language: rounded-2xl, hairline
 * white border lifting to lime on hover, faint white fill and a half-pixel rise.
 *
 * `index` renders the archive position as a display numeral, which is what turns
 * a plain grid into something that reads as a numbered index.
 */
export default function ArticleCard({
  article,
  index,
}: {
  article: Article
  /** Already-formatted archive number (`01`, `02`, …). Omit to hide it. */
  index?: string
}) {
  return (
    <article className="h-full">
      <Link
        href={`/articles/${article.slug}`}
        className="sheen group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        <div className="relative h-44 w-full shrink-0 overflow-hidden">
          <ArticleCover
            article={article}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {index && (
            <span
              aria-hidden="true"
              className="absolute left-4 top-4 font-heading text-xs tabular-nums text-white/40"
            >
              {index}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <ArticleMeta
            category={article.category}
            date={article.date}
            readingMinutes={getReadingMinutes(article)}
          />

          <h3 className="font-heading text-lg leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-lime">
            {article.title}
          </h3>

          <p className="font-body text-sm leading-relaxed text-white/50">
            {article.excerpt}
          </p>

          <span className="mt-auto flex items-center gap-1.5 pt-2 font-body text-[11px] font-semibold uppercase tracking-widest text-lime">
            Read article
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </article>
  )
}
