import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import PageCta from '@/components/shared/PageCta'
import ArticlesHero from '@/components/articles/ArticlesHero'
import FeaturedArticle from '@/components/articles/FeaturedArticle'
import ArticleCard from '@/components/articles/ArticleCard'
import ArchiveBrowser from '@/components/articles/ArchiveBrowser'
import t from '@/data/text.json'
import {
  ALL_CATEGORIES,
  countByCategory,
  getArticles,
  getFeaturedArticle,
  getLatestArticles,
  getUsedCategories,
} from '@/data/articles'
import {
  buildBlogSchema,
  buildBreadcrumbSchema,
  buildItemListSchema,
  buildWebPageSchema,
} from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const a = t.articles

export const metadata: Metadata = buildPageMetadata({
  path: '/articles',
  title: a.meta.title,
  description: a.meta.description,
  socialDescription:
    'Plain-English trading articles from FinVibe Capital: spreads, leverage, account types and getting the most from MetaTrader 5.',
})

/**
 * The archive is described as a `Blog` with an `ItemList` of its entries, and
 * each entry's full `BlogPosting` is emitted on its own page rather than inlined
 * here — describing the same article twice in one graph gains nothing.
 *
 * The previous `/blog` route withheld this node entirely while every entry was
 * placeholder copy. `src/data/articles.ts` replaced those with real editorial
 * content, so there is no longer an article being announced that does not exist.
 */
const jsonLd = [
  buildWebPageSchema({
    path: '/articles',
    name: a.meta.title,
    description: a.meta.description,
    type: 'CollectionPage',
  }),
  buildBlogSchema({ name: a.meta.title, description: a.meta.description }),
  buildItemListSchema(
    'https://finvibescapital.com/articles#list',
    getArticles().map((article) => ({
      path: `/articles/${article.slug}`,
      name: article.title,
    }))
  ),
  buildBreadcrumbSchema([{ name: 'Articles', path: '/articles' }]),
]

export default function ArticlesPage() {
  const featured = getFeaturedArticle()
  const latest = getLatestArticles()
  const categories = getUsedCategories()

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        <ArticlesHero />

        {featured && <FeaturedArticle article={featured} />}

        {/* ── Archive ── */}
        <section aria-labelledby="archive-heading" className="relative bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-24">
            <div className="mb-10 md:mb-12">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                  {a.archive.eyebrow}
                </p>
              </div>

              <h2
                id="archive-heading"
                className="font-heading text-[clamp(2rem,4.5vw,4rem)] uppercase leading-[0.95] tracking-tight text-white"
              >
                {a.archive.heading}
              </h2>
            </div>

            {/* Cards are rendered here, on the server, and handed to the client
                filter as ready-made nodes — see ArchiveBrowser. Numbering runs
                over the full archive, so the featured piece is 01. */}
            <ArchiveBrowser
              allLabel={ALL_CATEGORIES}
              categories={categories.map((category) => ({
                label: category,
                count: countByCategory(category),
              }))}
              items={latest.map((article, i) => ({
                slug: article.slug,
                category: article.category,
                card: (
                  <ArticleCard
                    article={article}
                    index={String(i + 2).padStart(2, '0')}
                  />
                ),
              }))}
            />

            {/* Contextual internal links, matching the pattern used by the FAQ
                sections elsewhere on the site. */}
            <p className="mt-16 max-w-3xl font-body text-sm leading-relaxed text-white/50">
              Explore the{' '}
              <Link
                href="/platform"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                MetaTrader 5 trading platform
              </Link>
              , see the{' '}
              <Link
                href="/#markets"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                instruments available to trade
              </Link>
              , follow{' '}
              <Link
                href="/news"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                live market news
              </Link>
              , check the{' '}
              <Link
                href="/faqs"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                frequently asked questions
              </Link>
              , or{' '}
              <Link
                href="/contact"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                contact our team
              </Link>
              .
            </p>
          </div>
        </section>

        <PageCta
          eyebrow={a.cta.eyebrow}
          heading={a.cta.heading}
          subtext={a.cta.subtext}
          primaryLabel={a.cta.primary}
          secondaryLabel={a.cta.secondary}
          secondaryHref="/platform"
        />

        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
