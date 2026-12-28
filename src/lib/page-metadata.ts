import type { Metadata } from 'next'
import { SITE_NAME, SITE_URL } from '@/lib/structured-data'

/**
 * Builds per-route metadata.
 *
 * Without this, every page inherits the root layout's `alternates.canonical`
 * and `openGraph` block, so all routes declared themselves canonical to the
 * home page and shared its social card. Each route now self-canonicalises and
 * carries its own Open Graph / Twitter copy.
 *
 * Titles are passed through as `absolute` so the root `%s | FinVibe Capital`
 * template is not appended to titles that already end in the brand name.
 */

interface PageMetadataOptions {
  /** Route path, leading slash, no trailing slash. Use '/' for the home page. */
  path: string
  title: string
  description: string
  /** Shorter copy for social cards. Defaults to `description`. */
  socialDescription?: string
  /** Share image for social cards. Defaults to the site-wide `/og-image.jpg`. */
  image?: { url: string; width: number; height: number; alt: string }
  /**
   * Marks the page as an article for Open Graph (`og:type=article` plus
   * `article:published_time`, `article:modified_time`, `article:author`,
   * `article:section`). Omit for ordinary pages, which stay `og:type=website`.
   */
  article?: { publishedTime: string; modifiedTime?: string; authors?: string[]; section?: string }
}

export function buildPageMetadata({
  path,
  title,
  description,
  socialDescription,
  image,
  article,
}: PageMetadataOptions): Metadata {
  const shareImage = image ?? { url: '/og-image.jpg', width: 1200, height: 630, alt: SITE_NAME }
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`
  const social = socialDescription ?? description

  return {
    title: { absolute: title },
    description,

    alternates: {
      canonical: path,
    },

    openGraph: {
      title,
      description: social,
      url,
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(article
        ? {
            type: 'article' as const,
            publishedTime: article.publishedTime,
            ...(article.modifiedTime ? { modifiedTime: article.modifiedTime } : {}),
            ...(article.authors ? { authors: article.authors } : {}),
            ...(article.section ? { section: article.section } : {}),
          }
        : { type: 'website' as const }),
      // Declaring `openGraph` at page level replaces the root block wholesale,
      // so the share image must be restated here or the page ships without one.
      images: [shareImage],
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description: social,
      images: [shareImage.url],
    },
  }
}
