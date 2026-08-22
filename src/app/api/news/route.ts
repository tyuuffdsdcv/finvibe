import { NextResponse } from 'next/server'
import { loadNews, MAX_ITEMS } from '@/lib/news'

/**
 * Market news endpoint.
 *
 * A thin wrapper over `loadNews()` in `src/lib/news.ts`, which holds the feed
 * list, parsing, dedupe and ordering. Two callers need it over HTTP:
 *
 *   - the home page news section, which fetches on scroll into view
 *   - the refresh control on `/news`
 *
 * `/news` itself renders its first screen on the server by calling `loadNews()`
 * directly, so it does not round-trip through this route.
 *
 * `?limit=` trims the payload for callers that only render a handful of cards.
 * Values are clamped in `loadNews`, so a hostile query string cannot widen the
 * fan-out. The response shape is unchanged from the previous implementation
 * (`{ items: [...] }` with `title`, `link`, `pubDate`, `description`, `image`),
 * so the existing home page consumer keeps working without modification.
 */
export async function GET(request: Request) {
  const requested = Number(new URL(request.url).searchParams.get('limit'))
  const limit = Number.isFinite(requested) && requested > 0 ? requested : MAX_ITEMS

  const wire = await loadNews(limit)

  // Every feed failed. Reported as a bad gateway so the caller can distinguish
  // "the aggregator is down" from "there is no news", which look identical in
  // an empty array.
  const status = wire.items.length === 0 ? 502 : 200

  return NextResponse.json(wire, { status })
}
