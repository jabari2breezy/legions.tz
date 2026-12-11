import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export const ease = {
  out: 'expo.out',
  inOut: 'power4.inOut',
  css: 'cubic-bezier(.16,1,.3,1)',
}

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const isTouch = () => window.matchMedia('(pointer: coarse)').matches

export let lenis: Lenis | null = null

export function initSmoothScroll() {
  if (lenis || prefersReduced()) return
  lenis = new Lenis({ lerp: 0.095, smoothWheel: true, syncTouch: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis?.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

export function scrollToEl(target: string | HTMLElement) {
  if (lenis) lenis.scrollTo(target, { duration: 1.6, offset: 0 })
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView({ behavior: 'smooth' })
}

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.classList.toggle('is-locked', locked)
}

/**
 * Runs GSAP set-up inside a context scoped to the returned ref, reverted on unmount.
 * Under reduced motion the callback still runs with `reduced = true` so it can set end states.
 */
export function useMotion<T extends HTMLElement = HTMLElement>(setup: (ctx: { root: T; reduced: boolean; mm: gsap.MatchMedia }) => void, deps: unknown[] = []) {
  const ref = useRef<T>(null)
  useLayoutEffect(() => {
    if (!ref.current) return
    const root = ref.current
    const mm = gsap.matchMedia()
    const ctx = gsap.context(() => setup({ root, reduced: prefersReduced(), mm }), root)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(id)
      mm.revert()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}

/** Number roll: animates the numeric part of strings like "11.7M", "100+", "2023–26". */
export function rollNumber(el: HTMLElement, trigger: Element) {
  const raw = el.dataset.value ?? el.textContent ?? ''
  const match = raw.match(/^([^\d]*)([\d,.]+)(.*)$/)
  if (!match || raw.includes('–')) return
  const [, pre, num, post] = match
  const decimals = num.includes('.') ? num.split('.')[1].length : 0
  const target = parseFloat(num.replace(/,/g, ''))
  const state = { v: 0 }
  const fmt = (v: number) => pre + v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post
  el.textContent = fmt(0)
  gsap.to(state, {
    v: target,
    duration: 1.8,
    ease: 'power3.out',
    scrollTrigger: { trigger, start: 'top 80%', once: true },
    onUpdate: () => (el.textContent = fmt(state.v)),
  })
}

export { gsap, ScrollTrigger }
