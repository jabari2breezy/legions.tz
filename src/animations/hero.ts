import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { motion } from './config'
import type { Ctx } from './config'

/** Headline line reveal, "old enough" underline, hero photo opening, nav fade. Returns a cleanup. */
export function hero(scope: HTMLElement, ctx: Ctx) {
  const h1 = scope.querySelector<HTMLElement>('[data-split-lines]')
  const cleanups: (() => void)[] = []
  const tl = gsap.timeline({ delay: 0.1 })

  if (h1) {
    const split = SplitText.create(h1, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
    cleanups.push(() => split.revert())
    tl.from(split.lines, { yPercent: 110, duration: motion.duration.slow, ease: motion.ease.reveal, stagger: motion.stagger.loose })
  }

  const photo = scope.querySelector<HTMLElement>('[data-hero-photo]')
  if (photo) {
    const img = photo.querySelector('img')
    tl.fromTo(photo, { clipPath: 'inset(14% 14% 14% 14% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: motion.duration.slow * 1.3, ease: motion.ease.reveal }, 0.05)
    if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: motion.duration.slow * 1.6, ease: motion.ease.reveal, clearProps: 'scale' }, 0.05)
  }

  tl.from(scope.querySelectorAll('[data-hero-in]'), { y: motion.distance.rise, autoAlpha: 0, duration: motion.duration.base, ease: motion.ease.soft, stagger: motion.stagger.base }, 0.35)

  const u = scope.querySelector<HTMLElement>('[data-underline]')
  if (u) {
    const line = document.createElement('span')
    line.className = 'u-line'
    line.setAttribute('aria-hidden', 'true')
    u.appendChild(line)
    cleanups.push(() => line.remove())
    tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: motion.duration.base, ease: motion.ease.soft }, '>-0.1')
  }

  const nav = document.querySelector('.site-nav')
  if (nav) tl.from(nav, { autoAlpha: 0, y: -12, duration: motion.duration.fast, ease: motion.ease.soft, clearProps: 'transform' }, '<')

  return () => cleanups.forEach((c) => c())
}
