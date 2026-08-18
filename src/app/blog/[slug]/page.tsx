import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import JsonLd from '@/components/JsonLd'
import ArticleCard from '@/components/blog/ArticleCard'
import ArticleImage from '@/components/blog/ArticleImage'
import ArticleMeta from '@/components/blog/ArticleMeta'
import SampleNotice from '@/components/blog/SampleNotice'
import {
  articles,
  formatArticleDate,
  getArticleBySlug,
  getRelatedArticles,
} from '@/data/blog'
import {
  buildBlogPostingSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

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

  return {
    ...buildPageMetadata({
      path: `/blog/${article.slug}`,
      title: `${article.title} | FinVibe Insights`,
      description: article.excerpt,
    }),

    // Placeholder entries are kept out of search results until they carry real
    // editorial content. Removing `sample` in the store lifts this on its own.
    ...(article.sample
      ? {
          robots: {
            index: false,
            follow: true,
            googleBot: { index: false, follow: true },
          },
        }
      : {}),
  }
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

  const jsonLd = [
    buildWebPageSchema({
      path: `/blog/${article.slug}`,
      name: article.title,
      description: article.excerpt,
    }),
    buildBreadcrumbSchema([
      { name: 'Insights', path: '/blog' },
      { name: article.title, path: `/blog/${article.slug}` },
    ]),
    // Only described as a BlogPosting once it is a real article.
    ...(article.sample
      ? []
      : [
          buildBlogPostingSchema({
            slug: article.slug,
            title: article.title,
            description: article.excerpt,
            date: article.date,
            author: article.author,
            section: article.category,
          }),
        ]),
  ]

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <article>
          {/* ── Header ── */}
          <header className="relative overflow-hidden bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-40 md:px-12 md:pt-48 lg:px-24">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb" className="mb-10">
                <ol className="flex flex-wrap items-center gap-2 font-body text-[11px] uppercase tracking-[0.2em] text-white/35">
                  <li>
                    <Link
                      href="/"
                      className="transition-colors duration-300 hover:text-lime"
                    >
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href="/blog"
                      className="transition-colors duration-300 hover:text-lime"
                    >
                      Insights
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
                  className="mb-6"
                />

                <h1 className="font-heading text-[clamp(2rem,5vw,4.25rem)] uppercase leading-[0.98] tracking-tight text-white">
                  {article.title}
                </h1>

                <p className="mt-7 font-body text-base leading-relaxed text-white/60 md:text-lg">
                  {article.excerpt}
                </p>

                <p className="mt-6 font-body text-xs uppercase tracking-widest text-white/35">
                  By {article.author} ·{' '}
                  <time dateTime={article.date}>
                    {formatArticleDate(article.date)}
                  </time>
                </p>
              </div>
            </div>
          </header>

          {/* ── Hero image ── */}
          <div className="bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-24">
              <div className="group relative h-56 w-full overflow-hidden rounded-2xl border border-white/10 sm:h-80 lg:h-[26rem]">
                <ArticleImage article={article} priority sizes="100vw" />
              </div>
            </div>
          </div>

          {article.sample && (
            <div className="bg-navy pt-10">
              <SampleNotice />
            </div>
          )}

          {/* ── Body ── */}
          <div className="bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 lg:px-24">
              <div className="max-w-3xl">
                {article.content.map((block, i) =>
                  block.type === 'h2' ? (
                    <h2
                      key={i}
                      className="mb-4 mt-12 font-heading text-[clamp(1.25rem,2.2vw,1.75rem)] uppercase tracking-tight text-white first:mt-0"
                    >
                      {block.text}
                    </h2>
                  ) : (
                    <p
                      key={i}
                      className="mb-5 font-body text-sm leading-relaxed text-white/60 md:text-base"
                    >
                      {block.text}
                    </p>
                  )
                )}

                <Link
                  href="/blog"
                  className="mt-12 inline-flex items-center gap-2 font-body text-[11px] font-semibold uppercase tracking-widest text-lime transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                >
                  <span aria-hidden="true">←</span>
                  Back to insights
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* ── Related ── */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="relative bg-navy"
          >
            <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-24">
              <div className="mb-10 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <h2
                  id="related-heading"
                  className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70"
                >
                  Related insights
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

        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
