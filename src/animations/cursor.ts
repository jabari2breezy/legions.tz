import { gsap } from 'gsap'
import { motion } from './config'

/** Desktop only: a dot that follows the pointer and grows into "View" over project cards. */
export function cursor(scope: HTMLElement) {
  const dot = document.createElement('div')
  dot.className = 'cursor'
  dot.setAttribute('aria-hidden', 'true')
  dot.innerHTML = '<span>View</span>'
  document.body.appendChild(dot)
  gsap.set(dot, { xPercent: -50, yPercent: -50, width: motion.cursor.size, height: motion.cursor.size, autoAlpha: 0 })

  const dur = 1 - motion.cursor.lerp * 4
  const toX = gsap.quickTo(dot, 'x', { duration: Math.max(0.15, dur), ease: 'power3' })
  const toY = gsap.quickTo(dot, 'y', { duration: Math.max(0.15, dur), ease: 'power3' })
  const move = (e: PointerEvent) => { toX(e.clientX); toY(e.clientY); gsap.to(dot, { autoAlpha: 1, duration: 0.2, overwrite: 'auto' }) }
  const leaveWin = () => gsap.to(dot, { autoAlpha: 0, duration: 0.2 })

  const grow = () => { dot.classList.add('is-view'); gsap.to(dot, { width: motion.cursor.grow, height: motion.cursor.grow, duration: 0.35, ease: motion.ease.soft }) }
  const shrink = () => { dot.classList.remove('is-view'); gsap.to(dot, { width: motion.cursor.size, height: motion.cursor.size, duration: 0.35, ease: motion.ease.soft }) }

  const cardsEls = Array.from(scope.querySelectorAll<HTMLElement>('[data-card]'))
  window.addEventListener('pointermove', move)
  document.addEventListener('pointerleave', leaveWin)
  cardsEls.forEach((c) => { c.addEventListener('pointerenter', grow); c.addEventListener('pointerleave', shrink) })

  return () => {
    window.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', leaveWin)
    cardsEls.forEach((c) => { c.removeEventListener('pointerenter', grow); c.removeEventListener('pointerleave', shrink) })
    dot.remove()
  }
}
