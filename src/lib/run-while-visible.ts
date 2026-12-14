'use client'

/**
 * Calls `start` while `el` is on screen AND the browser tab is in the
 * foreground, and `stop` as soon as either stops being true. Used to keep
 * continuous animations (WebGL loops, canvas particles, looping tweens) from
 * burning CPU/GPU when nobody can see them. Because they only pause while
 * invisible, nothing changes for the visitor.
 *
 * Returns a cleanup function that disconnects the observers and calls `stop`.
 */
export function runWhileVisible(
  el: Element,
  start: () => void,
  stop: () => void,
  rootMargin = '0px',
): () => void {
  let onScreen = true
  let running = false
  const sync = () => {
    const want = onScreen && !document.hidden
    if (want && !running) {
      running = true
      start()
    } else if (!want && running) {
      running = false
      stop()
    }
  }

  let io: IntersectionObserver | null = null
  if (typeof IntersectionObserver !== 'undefined') {
    io = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting)
        sync()
      },
      { rootMargin },
    )
    io.observe(el)
  }
  document.addEventListener('visibilitychange', sync)
  sync()

  return () => {
    io?.disconnect()
    document.removeEventListener('visibilitychange', sync)
    if (running) {
      running = false
      stop()
    }
  }
}
