'use client'

import { useEffect } from 'react'
import { GTM_ID } from '@/lib/analytics'

/** Upper bound on waiting for an idle moment once the page has loaded. */
const IDLE_TIMEOUT_MS = 2000

/**
 * Loads Google Tag Manager (and with it GA4, Google Ads, Meta Pixel and
 * Clarity) only after the page has fully loaded (window `load`), at the next
 * idle moment (at most IDLE_TIMEOUT_MS later). Nothing is removed: the same
 * container loads on every page view, just never during first paint or while
 * the page's own scripts are still loading.
 */
export default function DeferredGtm() {
  useEffect(() => {
    let idleId: number | null = null
    let timerId: number | null = null

    const inject = () => {
      const w = window as unknown as { dataLayer: unknown[]; __gtmLoaded?: boolean }
      if (w.__gtmLoaded) return
      w.__gtmLoaded = true
      w.dataLayer = w.dataLayer || []
      w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
      const s = document.createElement('script')
      s.async = true
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
      document.head.appendChild(s)
    }

    const afterLoad = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(inject, { timeout: IDLE_TIMEOUT_MS })
      } else {
        timerId = globalThis.setTimeout(inject, 1) as unknown as number
      }
    }

    if (document.readyState === 'complete') afterLoad()
    else window.addEventListener('load', afterLoad, { once: true })

    return () => {
      window.removeEventListener('load', afterLoad)
      if (idleId !== null) window.cancelIdleCallback(idleId)
      if (timerId !== null) globalThis.clearTimeout(timerId)
    }
  }, [])
  return null
}
