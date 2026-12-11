'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'
import { onFirstInteraction } from '@/lib/defer'

const CHATWOOT_BASE_URL = 'https://chat.finvibescapital.com'
const CHATWOOT_WEBSITE_TOKEN = 'fEqjqnDqSqemcCorCY3vkYBZ'

/**
 * The Chatwoot SDK pulls in ~2.4 MB of CSS/JS, so it is loaded on the
 * visitor's first interaction (or when the launcher is clicked) instead of on
 * every page load. Settings are unchanged from the previous inline snippet.
 */
function loadChatwoot() {
  const w = window as unknown as {
    __chatwootRequested?: boolean
    chatwootSettings?: Record<string, unknown>
    chatwootSDK?: { run: (o: { websiteToken: string; baseUrl: string }) => void }
  }
  if (w.__chatwootRequested) return
  w.__chatwootRequested = true
  w.chatwootSettings = {
    hideMessageBubble: true,
    position: 'right',
    locale: 'en',
    type: 'expanded_bubble',
    launcherTitle: "Let's talk",
  }
  const s = document.createElement('script')
  s.src = `${CHATWOOT_BASE_URL}/packs/js/sdk.js`
  s.async = true
  s.onload = () => w.chatwootSDK?.run({ websiteToken: CHATWOOT_WEBSITE_TOKEN, baseUrl: CHATWOOT_BASE_URL })
  document.body.appendChild(s)
}

type ChatwootApi = {
  toggleBubbleVisibility: (visibility: 'hide' | 'show') => void
  toggle: (state: 'open' | 'close') => void
}

declare global {
  interface Window {
    $chatwoot?: ChatwootApi
  }
}

export default function ChatwootLauncher() {
  useEffect(() => {
    const hideDefaultLauncher = () => {
      window.$chatwoot?.toggleBubbleVisibility('hide')
    }

    window.addEventListener('chatwoot:ready', hideDefaultLauncher)
    // Also cover the case where Chatwoot loaded before this component mounted.
    hideDefaultLauncher()
    const cancelLoad = onFirstInteraction(loadChatwoot)

    return () => {
      window.removeEventListener('chatwoot:ready', hideDefaultLauncher)
      cancelLoad()
    }
  }, [])

  const openChat = () => {
    track('chat_open')
    if (window.$chatwoot) {
      window.$chatwoot.toggle('open')
      return
    }

    // If the visitor clicks before the SDK finishes loading, start loading it
    // now and open it as soon as Chatwoot signals that it is ready.
    loadChatwoot()
    window.addEventListener(
      'chatwoot:ready',
      () => window.$chatwoot?.toggle('open'),
      { once: true },
    )
  }

  return (
    <button
      type="button"
      className="finvibe-chatwoot-launcher"
      onClick={openChat}
      aria-label="Talk to an expert — open live chat"
    >
      <span className="finvibe-chatwoot-launcher__label font-heading text-[11px] uppercase tracking-[0.2em]">TALK TO AN EXPERT</span>
      <span className="finvibe-chatwoot-launcher__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </button>
  )
}
