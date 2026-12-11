'use client'

import { useEffect } from 'react'
import { GTM_ID } from '@/lib/analytics'
import { onFirstInteraction } from '@/lib/defer'

/** Delay before GTM loads if the visitor has not interacted yet. */
const GTM_DELAY_MS = 3500

/**
 * Loads Google Tag Manager (and with it GA4, Google Ads, Meta Pixel and
 * Clarity) on the first interaction or after GTM_DELAY_MS, whichever is first.
 * Nothing is removed: the same container loads, just not during first paint.
 */
export default function DeferredGtm() {
  useEffect(() => {
    return onFirstInteraction(() => {
      const w = window as unknown as { dataLayer: unknown[]; __gtmLoaded?: boolean }
      if (w.__gtmLoaded) return
      w.__gtmLoaded = true
      w.dataLayer = w.dataLayer || []
      w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' })
      const s = document.createElement('script')
      s.async = true
      s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`
      document.head.appendChild(s)
    }, GTM_DELAY_MS)
  }, [])
  return null
}
