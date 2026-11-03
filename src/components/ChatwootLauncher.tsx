'use client'

import { useEffect } from 'react'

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
      <svg className="finvibe-chatwoot-launcher__icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.5C8.82 3.5 3 8.58 3 14.85c0 3.13 1.43 5.96 3.78 8.01L5.7 29l7.03-3.2c1.05.27 2.15.4 3.27.4 7.18 0 13-5.08 13-11.35S23.18 3.5 16 3.5Z" fill="currentColor" />
      </svg>
      <span>START TRADING</span>
    </button>
  )
}
