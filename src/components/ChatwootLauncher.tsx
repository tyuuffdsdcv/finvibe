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
      <span>START TRADING</span>
      <span className="finvibe-chatwoot-launcher__arrow" aria-hidden="true">
        →
      </span>
    </button>
  )
}
