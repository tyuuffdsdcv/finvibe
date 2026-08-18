import Link from 'next/link'
import type { Article } from '@/data/blog'
import ArticleImage from './ArticleImage'
import ArticleMeta from './ArticleMeta'

/**
 * The lead article.
 *
 * Deliberately heavier than a grid card: a two-column split at desktop, a taller
 * image, a display-scale title and a filled lime call to action, so the
 * editorial hierarchy is unmistakable before any text is read.
 */
export default function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section aria-labelledby="featured-heading" className="relative bg-navy">
      <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <div className="mb-10 flex items-center gap-3">
          <div className="h-px w-6 bg-lime" />
          <h2
            id="featured-heading"
            className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70"
          >
            Featured insight
          </h2>
        </div>

        <article>
          <Link
            href={`/blog/${article.slug}`}
            className="group grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:border-lime/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:p-8 lg:grid-cols-2 lg:gap-12"
          >
            <div className="relative h-56 w-full overflow-hidden rounded-xl sm:h-72 lg:h-full lg:min-h-[22rem]">
              <ArticleImage
                article={article}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col justify-center gap-5">
              <ArticleMeta category={article.category} date={article.date} />

              <h3 className="font-heading text-[clamp(1.6rem,3.2vw,2.75rem)] uppercase leading-[1.05] tracking-tight text-white transition-colors duration-300 group-hover:text-lime">
                {article.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-white/60 md:text-base">
                {article.excerpt}
              </p>

              <p className="font-body text-xs uppercase tracking-widest text-white/35">
                By {article.author}
              </p>

              <span className="mt-2 inline-flex w-fit items-center gap-2 bg-lime px-6 py-3 font-heading text-xs uppercase tracking-widest text-navy transition-colors duration-300 group-hover:bg-white">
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
      </div>
    </section>
  )
}
