'use client'

import { useEffect, useRef, useState } from 'react'

export default function LiveRates() {
  const sectionRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Only load TradingView script once the section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { rootMargin: '200px' }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || !containerRef.current) return

    containerRef.current.innerHTML = ''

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
      tabs: [
        {
          title: 'Forex',
          originalTitle: 'Forex',
          symbols: [
            { s: 'FX:EURUSD', d: 'EUR / USD' },
            { s: 'FX:GBPUSD', d: 'GBP / USD' },
            { s: 'FX:USDJPY', d: 'USD / JPY' },
            { s: 'FX:USDCHF', d: 'USD / CHF' },
            { s: 'FX:AUDUSD', d: 'AUD / USD' },
            { s: 'FX:USDCAD', d: 'USD / CAD' },
          ],
        },
        {
          title: 'Indices',
          originalTitle: 'Indices',
          symbols: [
            { s: 'FOREXCOM:SPXUSD', d: 'S&P 500' },
            { s: 'FOREXCOM:NSXUSD', d: 'Nasdaq 100' },
            { s: 'FOREXCOM:DJI', d: 'Dow Jones' },
            { s: 'INDEX:DEU40', d: 'DAX Index' },
            { s: 'INDEX:NKY', d: 'Nikkei 225' },
            { s: 'INDEX:UKX', d: 'FTSE 100' },
          ],
        },
        {
          title: 'Commodities',
          originalTitle: 'Commodities',
          symbols: [
            { s: 'COMEX:GC1!', d: 'Gold' },
            { s: 'COMEX:SI1!', d: 'Silver' },
            { s: 'NYMEX:CL1!', d: 'Crude Oil WTI' },
            { s: 'NYMEX:NG1!', d: 'Natural Gas' },
          ],
        },
        {
          title: 'Crypto',
          originalTitle: 'Crypto',
          symbols: [
            { s: 'BINANCE:BTCUSDT', d: 'Bitcoin' },
            { s: 'BINANCE:ETHUSDT', d: 'Ethereum' },
            { s: 'BINANCE:SOLUSDT', d: 'Solana' },
            { s: 'BINANCE:BNBUSDT', d: 'BNB' },
          ],
        },
      ],
    })

    wrapper.appendChild(script)
    containerRef.current.appendChild(wrapper)
  }, [visible])

  return (
    <section ref={sectionRef} className="relative w-full bg-[#000d38] py-20 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-[0.04] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-[#ceff00] text-sm font-semibold tracking-[0.2em] uppercase mb-3">
            Real-Time Data
          </p>
          <h2
            className="text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: 'var(--font-syne)' }}
          >
            Live Market Rates
          </h2>
          <p
            className="mt-4 text-[#7c7c7c] text-base max-w-xl"
            style={{ fontFamily: 'var(--font-dm)' }}
          >
            Monitor real-time prices across Forex, Indices, Commodities, and Crypto.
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
              <p className="text-red-400 text-sm font-semibold">Failed to load live rates</p>
              <p className="text-[#7c7c7c] text-xs max-w-md" style={{ fontFamily: 'var(--font-dm)' }}>{error}</p>
            </div>
          ) : (
            <div ref={containerRef} className="w-full min-h-[580px]" />
          )}
        </div>

        <p className="mt-4 text-right text-[#7c7c7c] text-xs" style={{ fontFamily: 'var(--font-dm)' }}>
          Powered by TradingView
        </p>
      </div>
    </section>
  )
}
