import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import RiskDisclaimer from '@/components/platform/RiskDisclaimer'
import RiskNote from '@/components/shared/RiskNote'
import PageCta from '@/components/shared/PageCta'
import NewsTicker from '@/components/news/NewsTicker'
import NewsWire from '@/components/news/NewsWire'
import t from '@/data/text.json'
import { loadNews, NEWS_REVALIDATE_SECONDS } from '@/lib/news'
import { buildBreadcrumbSchema, buildWebPageSchema } from '@/lib/structured-data'
import { buildPageMetadata } from '@/lib/page-metadata'

const n = t.news

/**
 * The wire is re-rendered every five minutes, matching the cache lifetime on the
 * individual feed requests in `src/lib/news.ts`. Rendering on the server rather
 * than in the browser means the headlines are in the HTML: search engines and AI
 * retrieval see real content, and the first paint is not an empty skeleton.
 *
 * Written as a literal because Next requires this export to be statically
 * analyzable — `NEWS_REVALIDATE_SECONDS` would compile but is rejected at build
 * time as an invalid segment config. The assertion below is what keeps the two
 * from drifting apart silently.
 */
export const revalidate = 300

/**
 * Compile-time guard on the literal above. If the shared feed cache lifetime is
 * ever changed without updating `revalidate`, this fails the type check rather
 * than shipping a page that re-renders on a different schedule to the data it
 * renders from.
 */
const _revalidateMatchesFeedCache: typeof NEWS_REVALIDATE_SECONDS extends 300
  ? true
  : never = true
void _revalidateMatchesFeedCache

export const metadata: Metadata = buildPageMetadata({
  path: '/news',
  title: n.meta.title,
  description: n.meta.description,
  socialDescription:
    'Live forex, commodities, equities and economic headlines for traders, sorted newest first and filterable by market.',
})

/**
 * No `NewsArticle` or `ItemList` node is emitted for the headlines.
 *
 * Every story on this page belongs to another publisher: we link to it, we do
 * not host it. Describing those items in our own structured data would be
 * claiming authorship of third-party reporting, so the page is described as
 * exactly what it is — a `CollectionPage` that aggregates links.
 */
const jsonLd = [
  buildWebPageSchema({
    path: '/news',
    name: n.meta.title,
    description: n.meta.description,
    type: 'CollectionPage',
  }),
  buildBreadcrumbSchema([{ name: 'Market News', path: '/news' }]),
]

export default async function NewsPage() {
  const wire = await loadNews()
  const everyFeedFailed = wire.items.length === 0

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section
          aria-labelledby="news-hero-heading"
          className="relative overflow-hidden bg-navy"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-60" />
            <div className="absolute -top-32 left-[-8%] h-[560px] w-[560px] rounded-full bg-lime/[0.055] blur-[130px]" />
            <div className="absolute bottom-[-40%] right-[-6%] h-[520px] w-[520px] rounded-full bg-lime/[0.03] blur-[120px]" />

          </div>

          <div className="relative mx-auto max-w-[1440px] px-6 pb-14 pt-36 md:px-12 md:pb-16 md:pt-44 lg:px-24">
            {/* z-10 keeps the copy above the artwork, which becomes an absolute
                layer later in the DOM at lg and would otherwise paint over the
                publisher pills. */}
            <div className="relative z-10 grid grid-cols-1 items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="mb-7 flex items-center gap-3">
                  <div className="h-px w-6 bg-lime" />
                  <p className="font-body text-[11px] uppercase tracking-[0.3em] text-lime/70">
                    {n.hero.eyebrow}
                  </p>
                </div>

                <h1
                  id="news-hero-heading"
                  aria-label={n.hero.h1}
                  className="font-heading text-[clamp(2.8rem,7vw,7rem)] uppercase leading-[0.86] tracking-tight"
                >
                  <span className="block text-white">{n.hero.heading[0]}</span>
                  <span className="block text-lime">{n.hero.heading[1]}</span>
                </h1>

                <p className="mt-8 max-w-xl font-body text-base leading-relaxed text-white/60 md:text-lg">
                  {n.hero.subtext}
                </p>
              </div>

              {/* Publisher roll-call, so attribution is visible before a single
                  card is read. Sourced from the wire itself, not hard-coded. */}
              <div className="relative">
                <p className="mb-4 font-body text-[10px] uppercase tracking-[0.28em] text-white/30">
                  {n.labels.source}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {[...new Set(wire.items.map((item) => item.source))].map((source) => (
                    <li
                      key={source}
                      className="rounded-full border border-white/12 px-3.5 py-1.5 font-body text-[11px] tracking-wide text-white/55"
                    >
                      {source}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Artwork.
                One element, two layouts, so the image is present at every
                breakpoint without duplicating it in the DOM. Below lg it is a
                normal block under the copy and the publisher pills, at close to
                the asset's own 16:9 ratio. From lg it becomes absolute and sits
                as a wide band behind the content, vertically centred.
                The asset has a genuinely transparent background, so it needs no
                blend mode; only a mask feathering the left edge, so it dissolves
                before it reaches the headline.

                NOTE ON REPLACING THIS IMAGE: give the new file a new name.
                `/images/:path*` is served with `max-age=604800` (see
                `next.config.ts`), so overwriting a file in place leaves every
                browser and CDN serving the previous version for up to a week.
                A new filename is a new URL, which is the only reliable way to
                make a swap visible immediately. */}
            {/* SIZING NOTE: the rendered globe is governed by `lg:h-*`, not
                `lg:w-*`. The box is proportionally wider than the asset's 16:9,
                so `object-contain` fits it to the box height and leaves slack
                on the width — reducing the width alone changes nothing until it
                drops below the fitted width. Scale this by moving the height,
                and keep the width comfortably clear of the headline. */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative mx-auto mt-10 aspect-[16/9] w-full max-w-[380px] sm:max-w-[440px] lg:absolute lg:right-0 lg:top-1/2 lg:z-0 lg:mt-0 lg:aspect-auto lg:h-[64%] lg:w-[50%] lg:max-w-none lg:-translate-y-1/2"
            >
              <div className="relative h-full w-full lg:[mask-image:linear-gradient(to_right,transparent,black_30%)]">
                <Image
                  src="/images/market-globe-lime.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 380px, (max-width: 1024px) 440px, 50vw"
                  className="object-contain object-center lg:object-right"
                />
              </div>
            </div>
          </div>

          <NewsTicker items={wire.items} />
        </section>

        {/* ── Every feed failed ── */}
        {everyFeedFailed ? (
          <section className="bg-navy">
            <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-32 lg:px-24">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-16 text-center md:px-12">
                <p className="font-heading text-[clamp(1.3rem,2.6vw,2rem)] uppercase tracking-tight text-white">
                  {n.labels.errorTitle}
                </p>
                <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-white/50">
                  {n.labels.errorBody}
                </p>
                <Link
                  href="/articles"
                  className="group mt-8 inline-flex items-center gap-2 border border-white/20 px-6 py-3 font-heading text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-lime/60 hover:text-lime"
                >
                  Read our articles instead
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <NewsWire initial={wire} />
        )}

        {/* Contextual internal links, matching the pattern used elsewhere. */}
        <div className="bg-navy">
          <div className="mx-auto max-w-[1440px] px-6 pb-16 md:px-12 lg:px-24">
            <p className="max-w-3xl font-body text-sm leading-relaxed text-white/50">
              Read our own{' '}
              <Link
                href="/articles"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                trading articles and guides
              </Link>
              , check the{' '}
              <Link
                href="/faqs"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                frequently asked questions
              </Link>
              , see which{' '}
              <Link
                href="/#markets"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                markets you can trade
              </Link>
              , or explore the{' '}
              <Link
                href="/platform"
                className="text-lime transition-colors duration-300 hover:text-white"
              >
                MetaTrader 5 platform
              </Link>
              , which carries an economic calendar and a live news feed inside the
              terminal.
            </p>
          </div>
        </div>

        <RiskNote text={n.disclaimer} />

        <PageCta
          eyebrow={t.articles.cta.eyebrow}
          heading="Trade the markets you are reading about"
          subtext="Every instrument in these headlines that FinVibe lists sits in one MetaTrader 5 account: forex, metals, commodities, indices and shares."
          primaryLabel="Open an account"
          secondaryLabel="Explore MetaTrader 5"
          secondaryHref="/platform"
        />

        <RiskDisclaimer />
      </main>
      <Footer />
    </>
  )
}
