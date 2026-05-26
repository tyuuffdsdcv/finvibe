'use client'

import { useEffect, useState } from 'react'

interface NewsItem {
  title: string
  link: string
  pubDate: string
  description: string
  image: string
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 animate-pulse">
      <div className="w-full h-48 bg-white/5" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-1/4 rounded bg-white/10" />
        <div className="h-4 w-full rounded bg-white/10" />
        <div className="h-4 w-3/4 rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/5" />
        <div className="h-3 w-2/3 rounded bg-white/5" />
      </div>
    </div>
  )
}

export default function ReutersNews() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/news')
      .then((r) => r.json())
      .then((data) => {
        if (data.items?.length) {
          setNews(data.items)
        } else {
          setError(true)
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section className="relative w-full bg-[#000a2e] py-20 overflow-hidden">
      {/* dot background */}
      <div className="absolute inset-0 bg-dot opacity-[0.04] pointer-events-none" />

      {/* lime glow */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(206,255,0,0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <p className="text-[#ceff00] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Market Intelligence
            </p>
            <h2
              className="text-4xl md:text-5xl font-bold text-white"
              style={{ fontFamily: 'var(--font-syne)' }}
            >
              Reuters News
            </h2>
            <p
              className="mt-4 text-[#7c7c7c] text-base max-w-xl"
              style={{ fontFamily: 'var(--font-dm)' }}
            >
              Breaking financial news and market analysis sourced live from Reuters.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-[#7c7c7c] uppercase tracking-widest" style={{ fontFamily: 'var(--font-dm)' }}>
              Sourced from
            </span>
            <span
              className="text-sm font-bold text-white border border-white/20 rounded px-3 py-1"
              style={{ fontFamily: 'var(--font-syne)', letterSpacing: '0.05em' }}
            >
              REUTERS
            </span>
          </div>
        </div>

        {/* grid */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {error && !loading && (
          <div className="text-center py-20 text-[#7c7c7c]" style={{ fontFamily: 'var(--font-dm)' }}>
            Unable to load news at this time. Please try again later.
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-[#ceff00]/40 transition-all duration-300 hover:-translate-y-1"
              >
                {/* image */}
                <div className="relative w-full h-48 overflow-hidden">
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        // swap to gradient placeholder on broken image
                        const el = e.currentTarget as HTMLImageElement
                        const parent = el.parentElement!
                        el.remove()
                        parent.style.background =
                          'linear-gradient(135deg, #000d38 0%, #001050 50%, #000820 100%)'
                        parent.innerHTML +=
                          '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">' +
                          '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ceff00" stroke-width="1.5" opacity="0.4"><path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z"/></svg>' +
                          '<span style="font-family:var(--font-syne);color:#7c7c7c;font-size:0.65rem;text-transform:uppercase;letter-spacing:0.15em">Financial News</span>' +
                          '</div>'
                      }}
                    />
                  ) : (
                    // gradient placeholder for feeds without images
                    <div
                      className="w-full h-full flex flex-col items-center justify-center gap-2"
                      style={{
                        background:
                          'linear-gradient(135deg, #000d38 0%, #001050 50%, #000820 100%)',
                      }}
                    >
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ceff00" strokeWidth="1.5" opacity={0.4}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
                      </svg>
                      <span
                        className="text-[#7c7c7c] text-[0.65rem] uppercase tracking-[0.15em]"
                        style={{ fontFamily: 'var(--font-syne)' }}
                      >
                        Financial News
                      </span>
                    </div>
                  )}

                  {/* lime tint on hover */}
                  <div className="absolute inset-0 bg-[#ceff00]/0 group-hover:bg-[#ceff00]/5 transition-colors duration-300 pointer-events-none" />
                </div>

                {/* content */}
                <div className="flex flex-col flex-1 p-5 gap-3">
                  <span
                    className="text-[#ceff00] text-xs font-semibold tracking-widest uppercase"
                    style={{ fontFamily: 'var(--font-dm)' }}
                  >
                    {formatDate(item.pubDate)}
                  </span>

                  <h3
                    className="text-white text-base font-semibold leading-snug group-hover:text-[#ceff00] transition-colors duration-200 line-clamp-3"
                    style={{ fontFamily: 'var(--font-syne)' }}
                  >
                    {item.title}
                  </h3>

                  {item.description && (
                    <p
                      className="text-[#7c7c7c] text-sm leading-relaxed line-clamp-3"
                      style={{ fontFamily: 'var(--font-dm)' }}
                    >
                      {item.description}
                    </p>
                  )}

                  <div className="mt-auto pt-3 flex items-center gap-1 text-[#ceff00] text-xs font-semibold uppercase tracking-widest" style={{ fontFamily: 'var(--font-dm)' }}>
                    Read article
                    <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
