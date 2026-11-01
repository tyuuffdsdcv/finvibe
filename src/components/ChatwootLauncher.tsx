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
      aria-label="Start trading — open live chat"
    >
      <svg className="finvibe-chatwoot-launcher__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3C6.9 3 3 6.6 3 11c0 2.1.9 4 2.5 5.3L5 21l4.8-2c.7.2 1.4.3 2.2.3 5.1 0 9-3.6 9-8.3S17.1 3 12 3Z" fill="currentColor" />
      </svg>
      <span>START TRADING</span>
    </button>
  )
}
