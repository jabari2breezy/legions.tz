import { gsap } from 'gsap'
import { motion } from './config'
import type { Ctx } from './config'

/** Pillar links, project card unmasking, desktop pinned project scroll and the phone card stack. */
export function cards(scope: HTMLElement, ctx: Ctx) {
  const cleanups: (() => void)[] = []

  // Pillars: numeral leads, the rest of the card follows.
  gsap.utils.toArray<HTMLElement>('[data-pillar]', scope).forEach((p, i) => {
    const numeral = p.querySelector('[data-numeral]')
    const rest = Array.from(p.children).filter((c) => c !== numeral)
    const tl = gsap.timeline({ delay: i * motion.stagger.loose, scrollTrigger: { trigger: p, start: 'top 90%', once: true } })
    tl.from(p, { y: motion.distance.rise, autoAlpha: 0, duration: motion.duration.base, ease: motion.ease.soft })
    if (numeral) tl.from(numeral, { y: motion.distance.numeral, autoAlpha: 0, duration: motion.duration.fast, ease: motion.ease.soft }, 0.05)
    tl.from(rest, { y: motion.distance.numeral, autoAlpha: 0, duration: motion.duration.fast, ease: motion.ease.soft, stagger: motion.stagger.tight }, 0.15)
  })

  // Project photos unmask from the bottom as they arrive.
  gsap.utils.toArray<HTMLElement>('[data-unmask]', scope).forEach((m) => {
    gsap.fromTo(m, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: motion.duration.slow, ease: motion.ease.reveal, scrollTrigger: { trigger: m, start: 'top 92%', once: true } })
  })

  const section = scope.querySelector<HTMLElement>('[data-hpin]')
  const track = scope.querySelector<HTMLElement>('[data-htrack]')
  if (section && track) {
    if (ctx.desktop) {
      // Desktop: pin the projects and scroll them sideways.
      gsap.set(track, { display: 'flex', gap: 28, width: 'max-content' })
      gsap.set(track.children, { width: 380, flex: 'none' })
      const distance = () => track.scrollWidth - (track.parentElement?.clientWidth ?? window.innerWidth)
      gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), pin: true, scrub: 1, invalidateOnRefresh: true } })
    } else {
      // Phones: each card sticks and the next slides over it.
      track.classList.add('card-stack')
      cleanups.push(() => track.classList.remove('card-stack'))
      const items = gsap.utils.toArray<HTMLElement>(track.children)
      items.forEach((card, i) => {
        card.style.setProperty('--i', String(i))
        const next = items[i + 1]
        if (!next) return
        gsap.to(card, { scale: 0.94, autoAlpha: 0.6, ease: 'none', scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true } })
      })
    }
  }

  return () => cleanups.forEach((c) => c())
}
