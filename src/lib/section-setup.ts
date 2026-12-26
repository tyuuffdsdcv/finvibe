/**
 * Spreads the home page sections' GSAP setup over several short tasks.
 *
 * Each section builds its tweens and ScrollTriggers in an effect, and building
 * them measures the page. On a first load React runs all of those effects back
 * to back, which froze the main thread in one long task just as the visitor
 * starts to scroll or tap. Queued here, each section is set up in its own task
 * and the browser can respond in between.
 *
 * The order is kept (first in, first out), because ScrollTriggers below the
 * pinned Markets track must be created after the pin.
 *
 * Only a first load without a #fragment is spread out. When a fragment is being
 * sought, or when the visitor arrives from another page, <SmoothScroll /> needs
 * the pins to exist before it positions the page, so setup stays immediate.
 */

type Job = { run: () => () => void; cancelled: boolean; cleanup?: () => void }

const queue: Job[] = []
let draining = false
let firstLoad = true

/** Called by <SmoothScroll /> once the first page has mounted. */
export function endFirstLoad() {
  firstLoad = false
}

function drainNext() {
  const job = queue.shift()
  if (!job) {
    draining = false
    return
  }
  // Schedule first, so one section failing cannot hold back the ones below it.
  setTimeout(drainNext, 0)
  if (!job.cancelled) job.cleanup = job.run()
}

/**
 * Run a section's animation setup, now or in its own task (see above).
 * `run` returns its cleanup; the returned function is the effect's cleanup.
 */
export function setupSection(run: () => () => void): () => void {
  if (!firstLoad || window.location.hash.length > 1) return run()

  const job: Job = { run, cancelled: false }
  queue.push(job)
  if (!draining) {
    draining = true
    setTimeout(drainNext, 0)
  }
  return () => {
    job.cancelled = true
    job.cleanup?.()
  }
}
