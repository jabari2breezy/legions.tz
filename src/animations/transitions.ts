import { gsap } from 'gsap'
import { motion } from './config'

/**
 * Wine wipe with the Legions mark between routes. Covers on internal link
 * clicks, then uncovers once the new page has mounted. Hash links, new tabs,
 * modifier clicks and the back button are left alone.
 */
export function wipeOut(overlay: HTMLElement, onCovered: () => void) {
  const reduce = window.matchMedia(motion.media.reduce).matches
  if (reduce) return onCovered()
  gsap.killTweensOf(overlay)
  gsap.set(overlay, { visibility: 'visible', pointerEvents: 'auto' })
  gsap.timeline({ onComplete: onCovered })
    .fromTo(overlay, { yPercent: 100 }, { yPercent: 0, duration: motion.duration.wipe, ease: 'power4.inOut' })
    .fromTo(overlay.querySelector('img'), { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.4, ease: motion.ease.soft }, '-=0.25')
}

export function wipeIn(overlay: HTMLElement) {
  if (getComputedStyle(overlay).visibility !== 'visible') return
  gsap.timeline({ onComplete: () => gsap.set(overlay, { visibility: 'hidden', pointerEvents: 'none' }) })
    .to(overlay.querySelector('img'), { autoAlpha: 0, duration: 0.25 })
    .to(overlay, { yPercent: -100, duration: motion.duration.wipe, ease: 'power4.inOut' }, '-=0.05')
}

/** Should this click get the wipe? Returns the destination path or null. */
export function internalTarget(e: MouseEvent): string | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null
  const a = (e.target as HTMLElement).closest('a')
  if (!a || a.target || a.hasAttribute('download') || a.dataset.copy) return null
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin) return null
  if (url.pathname === location.pathname) return null // same page, e.g. #give
  return url.pathname + url.search + url.hash
}
