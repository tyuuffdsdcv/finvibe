/**
 * When the splash is allowed to play.
 *
 * Two conditions, both required:
 *
 *   1. The visitor *entered the site* on the home page. The splash marks
 *      arriving at FinVibe, so it belongs to a document opened at `/` — not to
 *      someone who came in at `/blog` and later clicked through to a home-page
 *      section. `LockGate` only renders on `/` at all, so this rule exists for
 *      that one case: a client-side navigation into the home page from
 *      somewhere else in the site.
 *
 *   2. It has not already played in this browsing session, so a reload or a
 *      return to the home page does not repeat it.
 *
 * `sessionStorage`, not `localStorage`: the gate should return for a genuinely
 * new visit, and a session store is cleared when the tab closes while surviving
 * reloads and same-tab navigation. Every access is wrapped, because storage
 * throws rather than returning null under some privacy modes — and a visitor
 * whose storage is unavailable simply sees the splash, which is the safe way to
 * fail.
 *
 * ── Nothing here touches server-rendered markup ─────────────────────────────
 * The head script below runs before hydration and must therefore not alter any
 * element React renders. `layout.tsx` renders `<html>` and `<body>`, so React
 * checks their attributes when it hydrates: an attribute stamped on either by
 * this script reads as the server and client disagreeing, and React reports a
 * hydration mismatch. So the entry path is kept on `window`, and the one thing
 * that has to affect the first paint — hiding a gate this session has already
 * dismissed — is done by appending a stylesheet, a node React never rendered
 * and does not diff.
 */

export const SPLASH_SEEN_KEY = 'finvibe_splash_seen'

/** Marks each layer of the gate, so the pre-paint rule below can hide it. */
export const OVERLAY_ATTRIBUTE = 'data-lockgate-overlay'

/** Marks the wrapper holding the page itself, which the gate fades in. */
export const CONTENT_ATTRIBUTE = 'data-lockgate-content'

/** The stylesheet appended before first paint when the gate is to be skipped. */
export const SPLASH_SKIP_STYLE_ID = 'finvibe-splash-skip'

const SKIP_RULES =
  `[${OVERLAY_ATTRIBUTE}]{display:none!important}` +
  `[${CONTENT_ATTRIBUTE}]{opacity:1!important}`

/**
 * Runs before hydration, from the document head.
 *
 * It settles two things that are only knowable at the very start of a document:
 *
 *   • the path it was entered on. Read any later and the answer is wrong: the
 *     chunk holding `LockGate` is only fetched for the home page, so on a
 *     `/blog` → `/` navigation it first evaluates once the URL already says
 *     `/`. This script runs on every route, before any of that. It is kept on
 *     `window` rather than the DOM precisely so React has nothing to disagree
 *     with.
 *
 *   • whether this session has already completed the splash. On a reload the
 *     server sends the gate's markup — it cannot know client-only session
 *     state — and the browser would paint it in the gap before hydration.
 *     Appending a stylesheet keeps it off that first paint without touching a
 *     single attribute React rendered.
 */
export const SPLASH_SESSION_SCRIPT =
  `try{window.__finvibeEntryPath=location.pathname;` +
  `if(sessionStorage.getItem('${SPLASH_SEEN_KEY}')==='true'){` +
  `var s=document.createElement('style');s.id='${SPLASH_SKIP_STYLE_ID}';` +
  `s.textContent=${JSON.stringify(SKIP_RULES)};` +
  `document.head.appendChild(s)}}catch(e){}`

declare global {
  interface Window {
    /** Set by {@link SPLASH_SESSION_SCRIPT} before any client routing. */
    __finvibeEntryPath?: string
  }
}

/**
 * Was this document opened on the home page?
 *
 * Safe to call while rendering. On the server there is no window, and the
 * server only ever renders `LockGate` for `/`, so the answer is `true` — which
 * is also what the client computes while hydrating that same markup. A
 * client-side mount reads the path the document was actually entered at, which
 * no amount of routing since has changed.
 */
export function enteredOnHomepage(): boolean {
  if (typeof window === 'undefined') return true

  // Falling back to the live path keeps a blocked head script from suppressing
  // the splash on the home page itself.
  return (window.__finvibeEntryPath ?? window.location.pathname) === '/'
}

/**
 * Whether the gate has opened in *this document*, as opposed to this session.
 *
 * Kept in the module rather than read from storage because it is the only
 * answer that is safe to use while rendering: it is false on the server and
 * false while hydrating, so the first client render always agrees with the
 * server's HTML, and it is true only on a later client-side mount — a submenu
 * click that brings the visitor back to the home page. That lets `LockGate`
 * decide not to render the gate at all on those, rather than rendering it and
 * then animating it away.
 */
let completedInThisDocument = false

/** Safe during render. See {@link completedInThisDocument}. */
export function splashCompletedInThisDocument(): boolean {
  return completedInThisDocument
}

/**
 * Has the splash already been completed in this browsing session?
 *
 * Reads storage, so it is only safe in an effect — during render it would
 * disagree with the server on a reload and break hydration.
 */
export function hasSeenSplash(): boolean {
  try {
    return window.sessionStorage.getItem(SPLASH_SEEN_KEY) === 'true'
  } catch {
    return false
  }
}

/** Record a completed splash. Only ever called once the gate has been opened. */
export function markSplashSeen(): void {
  completedInThisDocument = true
  try {
    window.sessionStorage.setItem(SPLASH_SEEN_KEY, 'true')
  } catch {
    // Storage unavailable — the gate simply plays again in the next document.
  }
}

/**
 * Drop the pre-paint stylesheet once React is about to show the gate for real.
 *
 * It is written from session state read before hydration; if that state has
 * since been cleared, the rules would otherwise hide a gate that is meant to
 * play, leaving the page held behind an invisible splash.
 */
export function clearSplashSkipStyle(): void {
  document.getElementById(SPLASH_SKIP_STYLE_ID)?.remove()
}
