import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from './config'

/** Thin scroll progress line at the top of the page. */
export function progress() {
  const bar = document.createElement('div')
  bar.className = 'scroll-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.appendChild(bar)
  const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) })
  return () => { st.kill(); bar.remove() }
}

/** Tap-to-copy on payment numbers, with a small "Copied" note. Runs even with reduced motion. */
export function copyNumbers(scope: HTMLElement) {
  const els = Array.from(scope.querySelectorAll<HTMLElement>('[data-copy]'))
  const onClick = async (e: MouseEvent) => {
    const el = e.currentTarget as HTMLElement
    const value = el.dataset.copy
    if (!value || !navigator.clipboard) return // no clipboard: let the tel: link work as normal
    e.preventDefault()
    try { await navigator.clipboard.writeText(value) } catch { return }
    let note = el.querySelector<HTMLElement>('.copied')
    if (!note) {
      note = document.createElement('span')
      note.className = 'copied'
      note.setAttribute('role', 'status')
      note.textContent = 'Copied'
      el.appendChild(note)
    }
    gsap.killTweensOf(note)
    gsap.fromTo(note, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: motion.ease.soft })
    gsap.to(note, { autoAlpha: 0, duration: 0.3, delay: 1.6 })
  }
  els.forEach((el) => { el.addEventListener('click', onClick); el.title = 'Tap to copy' })
  return () => els.forEach((el) => { el.removeEventListener('click', onClick); el.querySelector('.copied')?.remove() })
}

export function grain() {
  document.documentElement.style.setProperty('--grain', String(motion.grain))
}
