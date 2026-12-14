'use client'

import { useEffect, useRef, useState } from 'react'
import t from '@/data/text.json'

const lr = t.liveRates

export default function LiveRates() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Only load the TradingView script once the visitor actually scrolls the
  // section into view. The section sits right under the full-screen hero, so a
  // look-ahead margin would load the widget on page load; requiring part of it
  // to be on screen keeps the heavy third-party script off the initial load.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // The live price feed (TradingView's market-overview iframe, which keeps a
  // streaming connection open) starts only once the section is on screen AND
  // the page has finished loading, so it never competes with first paint.
  // While the tab sits in the background for longer than HIDDEN_GRACE_MS the
  // feed is shut down, and it is rebuilt as soon as the visitor comes back.
  useEffect(() => {
    if (!visible || !containerRef.current) return
    const container = containerRef.current
    const HIDDEN_GRACE_MS = 60_000
    let mounted = false
    let cancelled = false
    let hiddenTimer: number | null = null

    const mount = () => {
      if (mounted || cancelled || document.hidden) return
      mounted = true
      container.innerHTML = ''

      const wrapper = document.createElement('div')
      wrapper.className = 'tradingview-widget-container'
      wrapper.style.cssText = 'width:100%;height:100%'

      const widgetDiv = document.createElement('div')
      widgetDiv.className = 'tradingview-widget-container__widget'
      wrapper.appendChild(widgetDiv)

      const script = document.createElement('script')
      script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js'
      script.type = 'text/javascript'
      script.async = true
      script.onerror = () => {
        setError('Live rates are currently unavailable (403 Forbidden). TradingView may have blocked this domain. Please try again later or contact support.')
      }
      script.innerHTML = JSON.stringify({
        colorTheme: 'dark',
        dateRange: '1D',
        showChart: true,
        locale: 'en',
        isTransparent: true,
        showSymbolLogo: true,
        showFloatingTooltip: false,
        width: '100%',
        height: '580',
        tabs: lr.tabs.map(tab => ({
          title: tab.title,
          originalTitle: tab.title,
          // Symbols come from src/data/text.json. Only use symbols that TradingView's
          // FREE embed widget serves (e.g. FX:, OANDA:, FOREXCOM:, TVC:USOIL, BINANCE:).
          // Exchange futures (COMEX:, NYMEX:, CBOT:, CME:) and INDEX: symbols show a red
          // error icon / "No data here yet". Before merging any symbol change, check
          // every tab (Forex, Indices, Commodities, Crypto) shows a price on each row.
          symbols: tab.symbols.map(sym => ({ s: sym.s, d: sym.d })),
        })),
      })

      wrapper.appendChild(script)
      container.appendChild(wrapper)
    }

    const unmount = () => {
      if (!mounted) return
      mounted = false
      container.innerHTML = ''
    }

    const onVisibility = () => {
      if (document.hidden) {
        if (mounted && hiddenTimer === null) {
          hiddenTimer = window.setTimeout(() => {
            hiddenTimer = null
            unmount()
          }, HIDDEN_GRACE_MS)
        }
      } else {
        if (hiddenTimer !== null) {
          window.clearTimeout(hiddenTimer)
          hiddenTimer = null
        }
        if (document.readyState === 'complete') mount()
      }
    }

    const onLoad = () => mount()
    if (document.readyState === 'complete') mount()
    else window.addEventListener('load', onLoad, { once: true })
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelled = true
      window.removeEventListener('load', onLoad)
      document.removeEventListener('visibilitychange', onVisibility)
      if (hiddenTimer !== null) window.clearTimeout(hiddenTimer)
    }
  }, [visible])

  return (
    <section ref={sectionRef} className="relative w-full bg-[#000d38] py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[#ceff00] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            {lr.eyebrow}
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            {lr.heading}
          </h2>
          <p
            className="mt-4 text-[#7c7c7c] text-base max-w-xl"
            style={{ fontFamily: 'var(--font-dm)' }}
          >
            {lr.subtext}
          </p>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden border border-white/10"
          style={{ background: 'rgba(255,255,255,0.03)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#ceff00] to-transparent" />
          {error ? (
            <div className="w-full min-h-[580px] flex flex-col items-center justify-center gap-3 px-6 text-center">
              <svg className="w-10 h-10 text-red-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
              </svg>
              <p className="text-red-400 text-sm font-semibold">{lr.errorTitle}</p>
              <p className="text-[#7c7c7c] text-xs max-w-md" style={{ fontFamily: 'var(--font-dm)' }}>{error}</p>
            </div>
          ) : (
            <div ref={containerRef} className="w-full min-h-[580px]" />
          )}
        </div>

        <p className="mt-4 text-right text-[#7c7c7c] text-xs" style={{ fontFamily: 'var(--font-dm)' }}>
          {lr.poweredBy}
        </p>
      </div>
    </section>
  )
}
