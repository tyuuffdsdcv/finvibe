/**
 * Google Tag Manager is the single place tracking is configured. GA4, the
 * Meta Pixel and Microsoft Clarity are all tags inside the GTM container, so
 * the site code only loads GTM and pushes events to the dataLayer.
 */
export const GTM_ID = 'GTM-MNWKGHSB'

type DataLayerEvent = { event: string } & Record<string, unknown>

declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/** Push a custom event to GTM. Safe to call before GTM has loaded. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params } satisfies DataLayerEvent)
}
