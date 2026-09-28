import Link from 'next/link'
import t from '@/data/text.json'
import { getReadingMinutes, type Article } from '@/data/articles'
import ArticleCover from './ArticleCover'
import ArticleMeta from './ArticleMeta'

const a = t.articles

/**
 * The lead article.
 *
 * Deliberately heavier than a grid card: a two-column split at desktop, a taller
 * cover, a display-scale title, the takeaway list surfaced up front and a filled
 * lime call to action, so the editorial hierarchy is unmistakable before any
 * text is read.
 *
 * The takeaways are shown here rather than only on the article page because they
 * are the strongest argument for clicking through: three lines that say what the
 * piece will actually tell you.
 */
export default function FeaturedArticle({ article }: { article: Article }) {
  return (
    <section aria-labelledby="featured-heading" className="relative bg-navy">
      <div className="mx-auto max-w-[1440px] px-6 pb-20 md:px-12 md:pb-24 lg:px-24">
        <div className="mb-10 flex items-center gap-3">
          <div className="h-px w-6 bg-lime" />
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
            {a.featured.eyebrow}
          </p>
        </div>

        <article>
          <Link
            href={`/articles/${article.slug}`}
            className="group grid grid-cols-1 gap-8 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-300 hover:border-lime/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12"
          >
            <div className="relative h-60 w-full overflow-hidden rounded-2xl sm:h-80 lg:h-full lg:min-h-[26rem]">
              <ArticleCover
                article={article}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            <div className="flex flex-col justify-center gap-5">
              <ArticleMeta
                category={article.category}
                date={article.date}
                readingMinutes={getReadingMinutes(article)}
              />

              <h2
                id="featured-heading"
                className="font-heading text-[clamp(1.7rem,3.4vw,3rem)] uppercase leading-[1.02] tracking-tight text-white transition-colors duration-300 group-hover:text-lime"
              >
                {article.title}
              </h2>

              <p className="font-body text-sm leading-relaxed text-white/60 md:text-base">
                {article.excerpt}
              </p>

              {/* Takeaways, as a preview of the argument rather than a summary
                  of the topic. Decorative marker, so the bullet is not read. */}
              <ul className="mt-1 space-y-2.5 border-l border-lime/25 pl-5">
                {article.takeaways.slice(0, 3).map((line) => (
                  <li
                    key={line}
                    className="font-body text-[13px] leading-relaxed text-white/45"
                  >
                    {line}
                  </li>
                ))}
              </ul>

              <span className="mt-3 inline-flex w-fit items-center gap-2 bg-lime px-7 py-3.5 font-heading text-[11px] uppercase tracking-[0.2em] text-navy transition-colors duration-300 group-hover:bg-white">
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
