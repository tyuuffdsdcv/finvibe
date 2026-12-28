import { MetadataRoute } from 'next'
import { getArticles } from '@/data/articles'
import { FAQS_UPDATED } from '@/data/faqs'
import { SITE_URL } from '@/lib/structured-data'

/**
 * XML sitemap.
 *
 * Every route the site serves is listed, including each article. The previous
 * version deliberately withheld individual posts because they were placeholder
 * entries carrying `noindex`; `src/data/articles.ts` replaced those with real
 * content, so they belong here now.
 *
 * Article entries are generated from the store rather than written out by hand,
 * so publishing a new one needs no change to this file. `lastModified` uses each
 * article's own `updated` date, or its publication date if it has none, which is a truthful signal — stamping every
 * URL with `new Date()` tells crawlers the whole archive changed on every
 * deploy.
 *
 * `/blog` and `/blog/:slug` are absent on purpose: they now 308 to `/articles`
 * (see `next.config.ts`), and a sitemap should list destinations rather than
 * redirects.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL
  const now = new Date()
  const articles = getArticles()

  // The archive page changes when an article is published, so its lastmod is
  // the newest article's date. Pages whose copy only changes when someone edits
  // it carry no lastmod at all: stamping them with the build time told crawlers
  // every legal and company page changed on every deploy, which teaches Google
  // to ignore the field. Home and /news really do change daily.
  const newestArticle = articles.reduce<Date | undefined>((latest, a) => {
    const d = new Date(a.date)
    return !latest || d > latest ? d : latest
  }, undefined)

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/platform`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      // Indexable Q&A pairs with FAQPage markup, so it is the strongest
      // search surface on the site after the home and platform pages.
      url: `${baseUrl}/faqs`,
      lastModified: new Date(FAQS_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: newestArticle,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/mission`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      // Aggregated third-party headlines, refreshed every five minutes. Useful
      // to crawl often, but it is not our own content, hence the lower priority.
      url: `${baseUrl}/news`,
      lastModified: now,
      changeFrequency: 'hourly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/risk-disclosure`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/regulation`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/cookie-policy`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/careers`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ]

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: new Date(article.updated ?? article.date),
    changeFrequency: 'yearly',
    priority: 0.7,
  }))

  return [...staticRoutes, ...articleRoutes]
}
