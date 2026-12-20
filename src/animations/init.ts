import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import { motion } from './config'
import { hero } from './hero'
import { text } from './text'
import { numbers } from './numbers'
import { cards } from './cards'
import { cursor } from './cursor'
import { progress, copyNumbers, grain } from './extras'

gsap.registerPlugin(ScrollTrigger, SplitText)

/** Starts every motion system for the current page. Returns one cleanup for route changes. */
export function initMotion(scope: HTMLElement) {
  const mm = gsap.matchMedia()
  const always = [copyNumbers(scope)]
  grain()

  mm.add({ desktop: motion.media.desktop, touch: motion.media.touch, reduce: motion.media.reduce }, (c) => {
    const { desktop, reduce } = c.conditions as { desktop: boolean; touch: boolean; reduce: boolean }
    if (reduce) {
      // Reduced motion: content simply fades in once, nothing moves.
      gsap.utils.toArray<HTMLElement>('[data-rise],[data-stat],[data-fade],[data-pillar]', scope).forEach((el) => {
        gsap.from(el, { autoAlpha: 0, duration: 0.4, scrollTrigger: { trigger: el, start: 'top 95%', once: true } })
      })
      return
    }

    const ctx = { desktop, parallax: desktop ? motion.parallax.desktop : motion.parallax.touch, drift: desktop ? motion.drift.desktop : motion.drift.touch }
    const undo = [hero(scope, ctx), text(scope, ctx), numbers(scope), cards(scope, ctx), progress()]

    let lenis: Lenis | null = null
    const tick = (t: number) => lenis?.raf(t * 1000)
    if (desktop) {
      undo.push(cursor(scope))
      lenis = new Lenis({ lerp: motion.lenis.lerp, syncTouch: false, anchors: true })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    }

    ScrollTrigger.refresh()
    return () => {
      undo.forEach((u) => u())
      gsap.ticker.remove(tick)
      lenis?.destroy()
      delete (window as unknown as { __lenis?: Lenis }).__lenis
    }
  })

  document.documentElement.classList.remove('motion-pending')
  return () => { mm.revert(); always.forEach((u) => u()) }
}
