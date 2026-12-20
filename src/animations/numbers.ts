import { gsap } from 'gsap'
import { motion } from './config'

/**
 * Counts numbers up once when they enter view. Keeps prefixes and suffixes
 * ("+", " kg", "M"), decimals (3,729.7) and thousands commas.
 */
export function numbers(scope: HTMLElement) {
  const els = gsap.utils.toArray<HTMLElement>('[data-count]', scope)
  els.forEach((el) => {
    const original = (el.dataset.countText ??= el.textContent ?? '')
    const m = original.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/)
    if (!m) return
    const [, pre, num, post] = m
    const target = parseFloat(num.replace(/,/g, ''))
    const decimals = num.includes('.') ? num.split('.')[1].length : 0
    const commas = num.includes(',')
    const fmt = (v: number) =>
      commas ? v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals)
    const state = { v: 0 }
    el.textContent = pre + fmt(0) + post
    gsap.to(state, {
      v: target,
      duration: motion.duration.count,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => { el.textContent = pre + fmt(state.v) + post },
      onComplete: () => { el.textContent = original },
    })
  })
  // Put the real figures back if the page is left mid-count.
  return () => els.forEach((el) => { if (el.dataset.countText) el.textContent = el.dataset.countText })
}
