import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from './config'
import type { Ctx } from './config'

/** Scroll-scrubbed word fill, heading reveals, the drifting marks and Arabic word, simple rises and fades. */
export function text(scope: HTMLElement, ctx: Ctx) {
  const cleanups: (() => void)[] = []

  scope.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((p) => {
    const split = SplitText.create(p, { type: 'words' })
    cleanups.push(() => split.revert())
    const tl = gsap.timeline({ scrollTrigger: { trigger: p, start: 'top 85%', end: 'bottom 45%', scrub: 0.6 } })
    tl.fromTo(split.words, { opacity: motion.words.from }, { opacity: 1, ease: motion.ease.scrub, stagger: motion.stagger.tight })
    p.querySelectorAll<HTMLElement>('[data-hl]').forEach((hl) => {
      const at = split.words.indexOf(hl.querySelector('div') as Element)
      tl.to(hl, { color: motion.accent, duration: 0.3, ease: motion.ease.scrub }, Math.max(0, at) * motion.stagger.tight)
    })
  })

  gsap.utils.toArray<HTMLElement>('[data-mark]', scope).forEach((m, i) => {
    gsap.fromTo(m, { rotate: i % 2 ? 8 : -8, opacity: 0.55 }, { rotate: i % 2 ? -8 : 8, opacity: 1, ease: motion.ease.scrub, scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  gsap.utils.toArray<HTMLElement>('h2', scope).forEach((h) => {
    gsap.from(h, { yPercent: 40, autoAlpha: 0, duration: motion.duration.base, ease: motion.ease.soft, scrollTrigger: { trigger: h, start: 'top 88%', once: true } })
  })

  gsap.utils.toArray<HTMLElement>('[data-drift]', scope).forEach((el) => {
    gsap.fromTo(el, { xPercent: -ctx.drift }, { xPercent: ctx.drift, ease: motion.ease.scrub, scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  gsap.utils.toArray<HTMLElement>('[data-par]', scope).forEach((el) => {
    gsap.fromTo(el, { yPercent: -ctx.parallax }, { yPercent: ctx.parallax, ease: motion.ease.scrub, scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
  })

  gsap.utils.toArray<HTMLElement>('[data-shield]', scope).forEach((el) => {
    gsap.from(el, { y: motion.distance.rise, scale: 0.95, autoAlpha: 0, duration: motion.duration.slow, ease: motion.ease.reveal })
  })

  rise(scope, '[data-rise]')
  rise(scope, '[data-stat]')
  gsap.utils.toArray<HTMLElement>('[data-fade]', scope).forEach((el) => {
    gsap.from(el, { autoAlpha: 0, duration: motion.duration.slow, ease: motion.ease.soft, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
  })

  // The Ramadhan section darkens while it is on screen.
  scope.querySelectorAll<HTMLElement>('[data-deepen]').forEach((sec) => {
    const veil = document.createElement('div')
    veil.className = 'deepen-veil'
    sec.prepend(veil)
    cleanups.push(() => veil.remove())
    gsap.to(veil, { opacity: motion.deepen, duration: motion.duration.slow, ease: motion.ease.soft, scrollTrigger: { trigger: sec, start: 'top 60%', end: 'bottom 40%', toggleActions: 'play reverse play reverse' } })
  })

  return () => cleanups.forEach((c) => c())
}

/** Fade-and-rise in batches so neighbours stagger together. */
function rise(scope: HTMLElement, selector: string) {
  const els = gsap.utils.toArray<HTMLElement>(selector, scope)
  if (!els.length) return
  gsap.set(els, { autoAlpha: 0, y: motion.distance.rise })
  ScrollTrigger.batch(els, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: motion.duration.base, ease: motion.ease.soft, stagger: motion.stagger.base, overwrite: true }),
  })
}
