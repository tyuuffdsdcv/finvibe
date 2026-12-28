import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import RiskNote from '@/components/shared/RiskNote'
import ArticleCard from '@/components/articles/ArticleCard'
import ArticleCover from '@/components/articles/ArticleCover'
import ArticleMeta from '@/components/articles/ArticleMeta'
import ArticleBody from '@/components/articles/ArticleBody'
import ArticleContents from '@/components/articles/ArticleContents'
import ReadingProgress from '@/components/articles/ReadingProgress'
import t from '@/data/text.json'
import {
  articles,
  formatArticleDate,
  getAdjacentArticles,
  getArticleBySlug,
  getArticleFaqs,
  getArticleSections,
  getReadingMinutes,
  getRelatedArticles,
  type Article,
} from '@/data/articles'
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const a = t.articles

/**
 * Every article is known at build time, so each one is prerendered. `params` is
 * a promise in this version of Next and must be awaited.
 */
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) return {}

  return buildPageMetadata({
    path: `/articles/${article.slug}`,
    title: `${article.title} | FinVibe Capital`,
    description: article.excerpt,
    article: {
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: [article.author],
      section: article.category,
    },
    ...(article.shareImage
      ? { image: { url: article.shareImage, width: 1200, height: 630, alt: article.title } }
      : {}),
  })
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) notFound()

  const related = getRelatedArticles(article)
  const sections = getArticleSections(article)
  const readingMinutes = getReadingMinutes(article)
  const { previous, next } = getAdjacentArticles(article)

  const jsonLd = [
    buildWebPageSchema({
      path: `/articles/${article.slug}`,
      name: article.title,
      description: article.excerpt,
    }),
    buildBlogPostingSchema({
      slug: article.slug,
      title: article.title,
      description: article.excerpt,
      date: article.date,
      updated: article.updated,
      author: article.author,
      section: article.category,
      image: article.cover?.src,
      readingMinutes,
    }),
    buildBreadcrumbSchema([
      { name: 'Articles', path: '/articles' },
      { name: article.title, path: `/articles/${article.slug}` },
    ]),
  ]

  // FAQPage markup only where the article visibly renders the same Q&A.
  const faqs = getArticleFaqs(article)
  if (faqs.length > 0) jsonLd.push(buildFaqSchema(`/articles/${article.slug}`, faqs))

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <ReadingProgress targetId="article-root" />

      <main>
        <article id="article-root">
          {/* ── Header ── */}
          <header className="relative overflow-hidden bg-navy">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-grid opacity-50" />
              <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-lime/[0.05] blur-[130px]" />
            </div>

            <div className="relative mx-auto max-w-[1440px] px-6 pb-12 pt-36 md:px-12 md:pt-44 lg:px-24">
              <nav aria-label="Breadcrumb" className="mb-10">
                <ol className="flex flex-wrap items-center gap-2 font-body text-[11px] uppercase tracking-[0.2em] text-white/35">
                  <li>
                    <Link href="/" className="transition-colors duration-300 hover:text-lime">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href="/articles"
                      className="transition-colors duration-300 hover:text-lime"
                    >
                      Articles
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <span aria-current="page" className="text-white/60">
                      {article.title}
                    </span>
                  </li>
                </ol>
              </nav>

              <div className="max-w-3xl">
                <ArticleMeta
                  category={article.category}
                  date={article.date}
                  readingMinutes={readingMinutes}
                  className="mb-6"
                />

                <h1 className="font-heading text-[clamp(2rem,5vw,4.25rem)] uppercase leading-[0.98] tracking-tight text-white">
                  {article.title}
                </h1>

                <p className="mt-7 font-body text-base leading-relaxed text-white/60 md:text-lg">
                  {article.excerpt}
                </p>

                <p className="mt-6 font-body text-xs uppercase tracking-widest text-white/35">
                  {a.detail.byline} {article.author} ·{' '}
                  <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                </p>
              </div>
            </div>
          </header>

          {/* ── Cover ── */}
          <div className="bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
              <div className="relative h-56 w-full overflow-hidden rounded-3xl border border-white/10 sm:h-80 lg:h-[28rem]">
                <ArticleCover article={article} priority sizes="100vw" still />
              </div>
            </div>
          </div>

          {/* ── Body, with takeaways and a contents rail ── */}
          <div className="bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 lg:px-24">
              <div className="grid grid-cols-1 gap-12 xl:grid-cols-[1fr_15rem] xl:gap-16">
                <div className="min-w-0">
                  {/* Takeaways first: the reader decides whether to continue
                      before spending five minutes finding out. */}
                  <aside
                    aria-labelledby="takeaways-heading"
                    className="mb-14 rounded-2xl border border-white/[0.09] bg-white/[0.02] px-6 py-7 md:px-8"
                  >
                    <h2
                      id="takeaways-heading"
                      className="mb-5 font-body text-[10px] font-bold uppercase tracking-[0.26em] text-lime"
                    >
                      {a.detail.takeaways}
                    </h2>
                    <ul className="space-y-3">
                      {article.takeaways.map((line) => (
                        <li
                          key={line}
                          className="grid grid-cols-[0.75rem_1fr] gap-3 font-body text-[14px] leading-relaxed text-white/60"
                        >
                          <span aria-hidden="true" className="pt-[0.45rem]">
                            <span className="block h-1 w-1 rounded-full bg-lime" />
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </aside>

                  <ArticleBody blocks={article.content} />

                  <Link
                    href="/articles"
                    className="mt-14 inline-flex items-center gap-2 font-body text-[11px] font-semibold uppercase tracking-widest text-lime transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                  >
                    <span aria-hidden="true">←</span>
                    {a.detail.back}
                  </Link>
                </div>

                <ArticleContents sections={sections} />
              </div>
            </div>
          </div>
        </article>

        {/* ── Previous / next ── */}
        {(previous || next) && (
          <nav
            aria-label="More articles"
            className="border-t border-white/[0.08] bg-navy"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-px px-6 md:grid-cols-2 md:px-12 lg:px-24">
              {previous && (
                <AdjacentLink article={previous} label={a.detail.previous} direction="prev" />
              )}
              {next && (
                <AdjacentLink article={next} label={a.detail.next} direction="next" />
              )}
            </div>
          </nav>
        )}

        {/* ── Related ── */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="relative bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 pb-24 pt-20 md:px-12 md:pb-32 lg:px-24">
              <div className="mb-10 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <h2
                  id="related-heading"
                  className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70"
                >
                  {a.detail.related}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                {related.map((entry) => (
                  <ArticleCard key={entry.slug} article={entry} />
                ))}
              </div>
            </div>
          </section>
        )}

        <RiskNote text={t.faqs.riskWarning} />
        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}

/** Previous / next pager entry. */
function AdjacentLink({
  article,
  label,
  direction,
}: {
  article: Article
  label: string
  direction: 'prev' | 'next'
}) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className={`group flex flex-col gap-2 py-8 transition-colors duration-300 hover:bg-white/[0.015] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime md:py-10 ${
        direction === 'next' ? 'md:items-end md:pl-10 md:text-right' : 'md:pr-10'
      }`}
    >
      <span className="flex items-center gap-2 font-body text-[10px] uppercase tracking-[0.24em] text-white/35">
        {direction === 'prev' && <span aria-hidden="true">←</span>}
        {label}
        {direction === 'next' && <span aria-hidden="true">→</span>}
      </span>

      <span className="font-heading text-lg uppercase leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-lime md:text-xl">
        {article.title}
      </span>
    </Link>
  )
}
