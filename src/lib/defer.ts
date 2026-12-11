/**
 * Run `fn` once, on the visitor's first interaction (scroll, pointer, key,
 * touch) or after `timeoutMs`, whichever comes first. Used to keep heavy
 * third-party code (chat widget, tag manager) off the critical path without
 * removing it. Pass `timeoutMs: null` to wait for interaction only.
 */
export function onFirstInteraction(fn: () => void, timeoutMs: number | null = null) {
  if (typeof window === 'undefined') return () => {}
  let done = false
  const events = ['scroll', 'pointerdown', 'keydown', 'touchstart', 'mousemove'] as const
  const run = () => {
    if (done) return
    done = true
    cleanup()
    fn()
  }
  const timer = timeoutMs === null ? null : window.setTimeout(run, timeoutMs)
  const cleanup = () => {
    events.forEach((e) => window.removeEventListener(e, run))
    if (timer !== null) window.clearTimeout(timer)
  }
  events.forEach((e) => window.addEventListener(e, run, { once: true, passive: true }))
  return cleanup
}
