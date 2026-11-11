'use client'

import { useEffect } from 'react'
import { track } from '@/lib/analytics'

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

    return () => {
      window.removeEventListener('chatwoot:ready', hideDefaultLauncher)
    }
  }, [])

  const openChat = () => {
    track('chat_open')
    if (window.$chatwoot) {
      window.$chatwoot.toggle('open')
      return
    }

    // If the visitor clicks before the SDK finishes loading, open it as soon
    // as Chatwoot signals that it is ready.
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
