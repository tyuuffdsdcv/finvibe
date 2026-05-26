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
    const image = rawImage.replace(/&amp;/g, '&')

    if (title && link) items.push({ title, link, pubDate, description, image })
    if (items.length >= 9) break
  }

  return items
}

export async function GET() {
  const errors: string[] = []

  for (const url of FEEDS) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NewsBot/1.0)' },
      })

      if (!res.ok) {
        errors.push(`${url} → HTTP ${res.status}`)
        continue
      }

      const xml = await res.text()
      const items = parseItems(xml)

      if (items.length > 0) {
        return NextResponse.json({ items })
      }

      errors.push(`${url} → 0 items parsed`)
    } catch (err) {
      errors.push(`${url} → ${String(err)}`)
    }
  }

  return NextResponse.json({ items: [], errors }, { status: 502 })
}
