'use client'

import { useEffect, useRef, useState } from 'react'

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

function ImgWithFallback({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(e) => {
        const el = e.currentTarget as HTMLImageElement
        const p = el.parentElement!
        el.remove()
        p.style.background = 'linear-gradient(135deg,#000d38 0%,#001050 60%,#000820 100%)'
      }}
    />
  ) : (
    <div
      className="w-full h-full"
      style={{ background: 'linear-gradient(135deg,#000d38 0%,#001050 60%,#000820 100%)' }}
    />
  )
}

/* ─── Hero card ─────────────────────────────────────────────── */
function HeroCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 hover:border-[#ceff00]/40 transition-all duration-300 lg:col-span-7 lg:row-span-2 min-h-[420px]"
    >
      {/* full-bleed image */}
      <div className="absolute inset-0">
        <ImgWithFallback
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* gradient overlay — strong at bottom, clear at top */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#000820] via-[#000820]/60 to-transparent" />
        {/* lime hover tint */}
        <div className="absolute inset-0 bg-[#ceff00]/0 group-hover:bg-[#ceff00]/5 transition-colors duration-300" />
      </div>

      {/* content pinned to bottom */}
      <div className="relative mt-auto p-6 lg:p-8 flex flex-col gap-3">
        <span
          className="inline-flex items-center gap-2 text-[#ceff00] text-[0.65rem] font-bold tracking-[0.2em] uppercase"
          style={{ fontFamily: 'var(--font-dm)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#ceff00] animate-pulse" />
          {formatDate(item.pubDate)}
        </span>

        <h3
          className="text-white text-2xl lg:text-3xl font-bold leading-tight group-hover:text-[#ceff00] transition-colors duration-200 line-clamp-3"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {item.title}
        </h3>

        {item.description && (
          <p
            className="text-white/60 text-sm leading-relaxed line-clamp-2"
            style={{ fontFamily: 'var(--font-dm)' }}
          >
            {item.description}
          </p>
        )}

        <div
          className="mt-1 flex items-center gap-1.5 text-[#ceff00] text-xs font-semibold uppercase tracking-widest"
          style={{ fontFamily: 'var(--font-dm)' }}
        >
          Read article
          <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </a>
  )
}

/* ─── Medium card ────────────────────────────────────────────── */
function MediumCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#ceff00]/40 transition-all duration-300 hover:-translate-y-0.5 lg:col-span-5"
    >
      <div className="relative w-full h-44 overflow-hidden shrink-0">
        <ImgWithFallback
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-[#ceff00]/0 group-hover:bg-[#ceff00]/5 transition-colors duration-300" />
      </div>

      <div className="flex flex-col flex-1 p-5 gap-2.5">
        <span
          className="text-[#ceff00] text-[0.6rem] font-bold tracking-[0.2em] uppercase"
          style={{ fontFamily: 'var(--font-dm)' }}
        >
          {formatDate(item.pubDate)}
        </span>
        <h3
          className="text-white text-base font-semibold leading-snug group-hover:text-[#ceff00] transition-colors duration-200 line-clamp-2"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {item.title}
        </h3>
        {item.description && (
          <p
            className="text-[#7c7c7c] text-sm leading-relaxed line-clamp-2"
            style={{ fontFamily: 'var(--font-dm)' }}
          >
            {item.description}
          </p>
        )}
        <div
          className="mt-auto pt-2 flex items-center gap-1 text-[#ceff00] text-[0.6rem] font-semibold uppercase tracking-widest"
          style={{ fontFamily: 'var(--font-dm)' }}
        >
          Read more
          <svg className="w-2.5 h-2.5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </a>
  )
}

/* ─── Compact card ───────────────────────────────────────────── */
function CompactCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-4 items-start rounded-2xl border border-white/10 bg-white/[0.02] hover:border-[#ceff00]/40 transition-all duration-300 p-4 hover:-translate-y-0.5 lg:col-span-4"
    >
      {/* thumbnail */}
      {item.image && (
        <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
          <ImgWithFallback
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}

      {/* text */}
      <div className="flex flex-col gap-1.5 min-w-0">
        <span
          className="text-[#ceff00] text-[0.58rem] font-bold tracking-[0.18em] uppercase"
          style={{ fontFamily: 'var(--font-dm)' }}
        >
          {formatDate(item.pubDate)}
        </span>
        <h3
          className="text-white text-sm font-semibold leading-snug group-hover:text-[#ceff00] transition-colors duration-200 line-clamp-3"
          style={{ fontFamily: 'var(--font-syne)' }}
        >
          {item.title}
        </h3>
      </div>
    </a>
  )
}

/* ─── Skeletons ──────────────────────────────────────────────── */
function SkeletonHero() {
  return (
    <div className="animate-pulse rounded-2xl bg-white/5 border border-white/10 lg:col-span-7 lg:row-span-2 min-h-[420px]" />
  )
}
function SkeletonMedium() {
  return (
    <div className="animate-pulse rounded-2xl overflow-hidden border border-white/10 lg:col-span-5">
      <div className="h-44 bg-white/5" />
      <div className="p-5 space-y-3">
        <div className="h-2.5 w-1/4 rounded bg-white/10" />
        <div className="h-4 w-full rounded bg-white/10" />
        <div className="h-4 w-3/4 rounded bg-white/10" />
      </div>
    </div>
  )
}
function SkeletonCompact() {
  return (
    <div className="animate-pulse flex gap-4 p-4 rounded-2xl border border-white/10 bg-white/5 lg:col-span-4">
      <div className="w-20 h-20 rounded-xl bg-white/10 shrink-0" />
      <div className="flex-1 space-y-2 pt-1">
        <div className="h-2 w-1/3 rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-4/5 rounded bg-white/10" />
      </div>
    </div>
  )
}

/* ─── Main component ─────────────────────────────────────────── */
export default function ReutersNews() {
  const sectionRef = useRef<HTMLElement>(null)
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const fetched = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fetched.current) {
          fetched.current = true
          fetch('/api/news')
            .then((r) => r.json())
            .then((data) => {
              if (data.items?.length) setNews(data.items.slice(0, 6))
              else setError(true)
            })
            .catch(() => setError(true))
            .finally(() => setLoading(false))
        }
      },
      { rootMargin: '300px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full bg-[#000a2e] py-20 overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-[0.04] pointer-events-none" />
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
            <span
              className="text-xs text-[#7c7c7c] uppercase tracking-widest"
              style={{ fontFamily: 'var(--font-dm)' }}
            >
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

        {/* bento grid */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-auto">
            <SkeletonHero />
            <SkeletonMedium />
            <SkeletonMedium />
            <SkeletonCompact />
            <SkeletonCompact />
            <SkeletonCompact />
          </div>
        )}

        {error && !loading && (
          <div
            className="text-center py-20 text-[#7c7c7c]"
            style={{ fontFamily: 'var(--font-dm)' }}
          >
            Unable to load news at this time. Please try again later.
          </div>
        )}

        {!loading && !error && news.length >= 6 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 auto-rows-auto">
            <HeroCard   item={news[0]} />
            <MediumCard item={news[1]} />
            <MediumCard item={news[2]} />
            <CompactCard item={news[3]} />
            <CompactCard item={news[4]} />
            <CompactCard item={news[5]} />
          </div>
        )}

        {/* fallback: fewer than 6 items — uniform grid */}
        {!loading && !error && news.length > 0 && news.length < 6 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {news.map((item, i) => (
              <MediumCard key={i} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
