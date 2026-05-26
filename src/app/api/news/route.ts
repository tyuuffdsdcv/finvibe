import { NextResponse } from 'next/server'

const FEEDS = [
  'https://www.theguardian.com/business/rss',
  'https://feeds.bbci.co.uk/news/business/rss.xml',
  'https://www.cnbc.com/id/100003114/device/rss/rss.html',
]

function extractTag(block: string, tag: string): string {
  const re = new RegExp(
    `<${tag}(?:\\s[^>]*)?><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>|<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,
    'i'
  )
  const m = block.match(re)
  return (m?.[1] ?? m?.[2] ?? '').trim()
}

function extractAttr(block: string, tagLocalName: string, attr: string): string {
  const re = new RegExp(
    `<(?:[\\w-]+:)?${tagLocalName}[^>]*\\s${attr}=["']([^"']+)["']`,
    'i'
  )
  return block.match(re)?.[1] ?? ''
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#039;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
}

function stripHtml(html: string): string {
  // decode entities first so encoded tags like &lt;p&gt; are also removed
  const decoded = decodeEntities(html)
  return decoded.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

function upgradeImageUrl(url: string): string {
  if (!url) return url
  // BBC: path contains /standard/240/ — bump to /standard/800/
  if (url.includes('ichef.bbci.co.uk')) {
    return url.replace(/\/standard\/\d+\//, '/standard/800/')
  }
  return url
}

async function fetchOgImage(articleUrl: string): Promise<string> {
  try {
    const controller = new AbortController()
    const t = setTimeout(() => controller.abort(), 3000)
    const res = await fetch(articleUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NewsBot/1.0)' },
      signal: controller.signal,
    })
    clearTimeout(t)
    if (!res.ok) return ''
    const html = await res.text()
    // og:image can have content before or after property attr
    const m =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/) ??
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/)
    return m?.[1] ?? ''
  } catch {
    return ''
  }
}

function parseItems(xml: string) {
  const items: { title: string; link: string; pubDate: string; description: string; image: string }[] = []

  for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
    const block = match[1]

    const title = stripHtml(extractTag(block, 'title'))
    const pubDate = extractTag(block, 'pubDate')
    const description = stripHtml(extractTag(block, 'description')).slice(0, 180)

    const linkMatch =
      block.match(/<link>\s*(https?:\/\/[^\s<]+)\s*<\/link>/i) ??
      block.match(/<guid[^>]*>\s*(https?:\/\/[^\s<]+)\s*<\/guid>/i)
    const link = linkMatch?.[1] ?? ''

    const rawImage =
      extractAttr(block, 'thumbnail', 'url') ||
      extractAttr(block, 'content', 'url') ||
      extractAttr(block, 'enclosure', 'url') ||
      (() => { const m = block.match(/<img[^>]+src=["']([^"']+)["']/i); return m?.[1] ?? '' })()
    const image = upgradeImageUrl(rawImage.replace(/&amp;/g, '&'))

    if (title && link) items.push({ title, link, pubDate, description, image })
    if (items.length >= 9) break
  }

  return items
}

export async function GET() {
  for (const url of FEEDS) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NewsBot/1.0)' },
        next: { revalidate: 300 },
      })

      if (!res.ok) continue

      const xml = await res.text()
      const parsed = parseItems(xml)
      if (parsed.length === 0) continue

      // Fetch full-size OG images in parallel (RSS thumbnails are often tiny)
      const items = await Promise.all(
        parsed.map(async (item) => {
          const needsUpgrade =
            !item.image ||
            item.image.includes('width=140') ||
            item.image.includes('width=240')
          if (needsUpgrade) {
            const og = await fetchOgImage(item.link)
            return { ...item, image: og || item.image }
          }
          return item
        })
      )

      if (items.length > 0) return NextResponse.json({ items })
    } catch {
      // try next feed
    }
  }

  return NextResponse.json({ items: [] }, { status: 502 })
}
