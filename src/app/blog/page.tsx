import type { Metadata } from 'next'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import NavLink from '@/components/NavLink'
import Footer from '@/components/Footer'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import JsonLd from '@/components/JsonLd'
import ArticleBrowser from '@/components/blog/ArticleBrowser'
import ArticleCard from '@/components/blog/ArticleCard'
import FeaturedArticle from '@/components/blog/FeaturedArticle'
import SampleNotice from '@/components/blog/SampleNotice'
import t from '@/data/text.json'
import {
  ALL_CATEGORIES,
  getFeaturedArticle,
  getLatestArticles,
  getUsedCategories,
  hasSampleArticles,
} from '@/data/blog'
import { buildWebPageSchema, buildBreadcrumbSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const b = t.blog

export const metadata: Metadata = buildPageMetadata({
  path: '/blog',
  title: b.meta.title,
  description: b.meta.description,
  socialDescription:
    'Market insights, trading education and MetaTrader 5 guidance from FinVibe Capital.',
})

/**
 * No `Blog` or `BlogPosting` node is emitted while the store holds sample
 * entries — see `src/data/blog.ts`. The page itself is real, so it is described
 * as a `WebPage` with a breadcrumb, exactly like every other route.
 */
const jsonLd = [
  buildWebPageSchema({
    path: '/blog',
    name: b.meta.title,
    description: b.meta.description,
  }),
  buildBreadcrumbSchema([{ name: 'Insights', path: '/blog' }]),
]

export default function BlogPage() {
  const featured = getFeaturedArticle()
  const latest = getLatestArticles()
  const categories = getUsedCategories()

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-16 pt-40 md:px-12 md:pb-20 md:pt-48 lg:px-24">
            <div className="flex items-center gap-3 mb-7">
              <div className="h-px w-6 bg-lime" />
              <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                {b.hero.eyebrow}
              </p>
            </div>

            <h1 className="font-heading text-[clamp(2.5rem,7vw,6rem)] uppercase leading-[0.92] tracking-tight text-white">
              {b.hero.heading}
            </h1>

            <p className="mt-8 max-w-2xl font-body text-base leading-relaxed text-white/60 md:text-lg">
              {b.hero.subtext}
            </p>

            <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/35">
              {b.hero.note}
            </p>

            <div className="mt-10 h-px w-full bg-white/[0.08]" />
          </div>
        </section>

        {hasSampleArticles() && (
          <div className="bg-navy pb-14">
            <SampleNotice />
          </div>
        )}

        {/* ── Featured ── */}
        {featured && <FeaturedArticle article={featured} />}

        {/* ── Latest ── */}
        <section aria-labelledby="latest-heading" className="relative bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-12 md:pb-32 lg:px-24">
            <div className="mb-10 md:mb-12">
              <div className="mb-7 flex items-center gap-3">
                <div className="h-px w-6 bg-lime" />
                <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                  {b.latest.eyebrow}
                </p>
              </div>

              <h2
                id="latest-heading"
                className="font-heading text-[clamp(2rem,4.5vw,4rem)] uppercase leading-[0.95] tracking-tight text-white"
              >
                {b.latest.heading}
              </h2>
            </div>

            {/* Cards are rendered here, on the server, and handed to the client
                filter as ready-made nodes — see ArticleBrowser. */}
            <ArticleBrowser
              allLabel={ALL_CATEGORIES}
              categories={categories}
              items={latest.map((article) => ({
                slug: article.slug,
                category: article.category,
                card: <ArticleCard article={article} />,
              }))}
            />

            {/* Contextual internal links, matching the pattern used by the
                FAQ sections elsewhere on the site. */}
            <p className="mt-16 max-w-3xl font-body text-sm leading-relaxed text-white/50">
              Explore the{' '}
              <Link
                href="/platform"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                MetaTrader 5 trading platform
              </Link>
              , see the{' '}
              {/* A cross-page fragment, so it goes through `NavLink` for the
                  same scroll handling the header and footer use. */}
              <NavLink
                item={{ label: 'instruments available to trade', href: '/#markets' }}
                className="text-lime transition-colors duration-300 hover:text-white"
              />
              , read{' '}
              <Link
                href="/mission"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                our mission and values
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

        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
