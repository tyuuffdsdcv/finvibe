import Link from 'next/link'
import type { Article } from '@/data/blog'
import ArticleImage from './ArticleImage'
import ArticleMeta from './ArticleMeta'

/**
 * A single article in the Latest Insights grid.
 *
 * Card styling follows the existing news cards: rounded-2xl, hairline white
 * border lifting to lime on hover, faint white fill and a 0.5px rise. Wrapped
 * in <article> so each entry is an addressable content unit, with the whole
 * card as one link rather than several competing ones.
 */
export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${article.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-lime/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
      >
        <div className="relative h-44 w-full shrink-0 overflow-hidden">
          <ArticleImage
            article={article}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-6">
          <ArticleMeta category={article.category} date={article.date} />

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
