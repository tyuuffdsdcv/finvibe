import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Shared motion rules for the GSAP sections.
 *
 * Phones (below the `md` breakpoint) get lighter motion: simple fade-ins that
 * play once instead of animations tied to every pixel of scroll, and no
 * parallax. Visitors whose OS asks for reduced motion get no decorative motion
 * at all. Desktop keeps the full scroll-linked experience.
 *
 * Don't use `once: true` on a ScrollTrigger here. A trigger that is already
 * passed when it is created (page reloaded part-way down, or opened at
 * /#contact) removes itself while GSAP is still looping over the trigger list,
 * and GSAP throws "Cannot read properties of undefined (reading 'end')", which
 * replaced the whole page with the error screen. The default toggleActions
 * already play an entrance once and never reverse it.
 */

const PHONE_QUERY = '(max-width: 767px)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

const matches = (query: string) =>
  typeof window !== 'undefined' && window.matchMedia(query).matches

export const isPhone = () => matches(PHONE_QUERY)
export const prefersReducedMotion = () => matches(REDUCED_MOTION_QUERY)

/** Parallax and other continuous scroll-driven movement: desktop only. */
export const allowParallax = () => !isPhone() && !prefersReducedMotion()

type RevealOptions = {
  start: string
  end: string
  scrub?: number | boolean
}

/**
 * A scroll reveal (`from` -> `to`).
 *
 * Desktop: scrubbed to the scroll position, exactly as before.
 * Phones: a short eased fade-in that plays once when the element enters, so the
 * phone is not recalculating the tween on every scroll frame.
 */
export function scrollReveal(
  target: gsap.TweenTarget,
  from: gsap.TweenVars,
  to: gsap.TweenVars,
  { start, end, scrub = 1 }: RevealOptions,
) {
  const trigger = target as gsap.DOMTarget
  if (isPhone()) {
    return gsap.fromTo(target, from, {
      ...to,
      ease: 'power2.out',
      duration: 0.6,
      scrollTrigger: { trigger, start },
    })
  }
  return gsap.fromTo(target, from, {
    ...to,
    ease: 'none',
    scrollTrigger: { trigger, start, end, scrub },
  })
}

/**
 * Runs looping (repeat: -1) animations only while `trigger` is on screen, and
 * pauses them when it scrolls away. Pass the animations already paused.
 */
export function playWhileVisible(
  trigger: gsap.DOMTarget,
  animations: gsap.core.Animation[],
) {
  if (prefersReducedMotion()) return
  ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) =>
      animations.forEach((a) => (self.isActive ? a.play() : a.pause())),
  })
}

/**
 * For visitors who asked the OS to reduce motion: jump every animation in a
 * GSAP context to its finished state (looping ones to their resting start)
 * and remove the scroll triggers. Call right after creating the context.
 */
export function settleForReducedMotion(ctx: gsap.Context) {
  if (!prefersReducedMotion()) return
  // `data` holds everything the context created (tweens and timelines).
  const created = (ctx as unknown as { data: unknown[] }).data
  created.forEach((item) => {
    if (!(item instanceof gsap.core.Animation)) return
    // Tweens inside a timeline are settled through their timeline.
    if (item.parent && item.parent !== gsap.globalTimeline) return
    item.scrollTrigger?.kill()
    if (item.repeat() === -1) item.pause(0)
    else item.progress(1).pause()
  })
  ScrollTrigger.refresh()
}
