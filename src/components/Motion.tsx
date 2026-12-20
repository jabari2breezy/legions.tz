'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

/**
 * Site motion: smooth scrolling, hero entrance, line-by-line heading reveals,
 * scroll reveals, badge pops, count-up numbers, photo depth and a pinned
 * horizontal scroll through the projects. Everything is skipped under reduced motion.
 */
export default function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let ctx: gsap.Context | null = null
    let mm: gsap.MatchMedia | null = null
    let lenis: Lenis | null = null
    const tick = (time: number) => lenis?.raf(time * 1000)

    const start = () => {
      lenis = new Lenis({ lerp: 0.09 })
      lenis.on('scroll', ScrollTrigger.update)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', onAnchor)
      })

      ctx = gsap.context(() => {
        const introOn = document.documentElement.classList.contains('intro-on')
        const introDelay = 0
        const heroIn = gsap.from('[data-hero-in]', { paused: introOn, delay: introDelay + 0.15, y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out' })
        const shieldIn = gsap.from('[data-shield]', { paused: introOn, delay: introDelay, y: 80, scale: 0.9, rotate: -2, autoAlpha: 0, duration: 1.6, ease: 'expo.out' })
        if (introOn) window.addEventListener('intro:done', () => { heroIn.play(); shieldIn.play() }, { once: true })

        // Headings rise out of a mask as they enter.
        gsap.utils.toArray<HTMLElement>('h2').forEach((el) => {
          gsap.fromTo(el, { yPercent: 60, clipPath: 'inset(0 0 100% 0)' }, {
            yPercent: 0, clipPath: 'inset(0 0 -10% 0)', duration: 1.1, ease: 'power4.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          })
        })
        gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) => {
          gsap.from(el, { y: 70, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
        })
        gsap.utils.toArray<HTMLElement>('[data-badge]').forEach((el) => {
          gsap.from(el, { scale: 0.4, rotate: -30, duration: 1.2, ease: 'back.out(1.8)', scrollTrigger: { trigger: el, start: 'top 92%', once: true } })
        })
        // Photos drift slower than the page for depth.
        gsap.utils.toArray<HTMLElement>('[data-par]').forEach((el) => {
          gsap.fromTo(el, { yPercent: -8, scale: 1.08 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
        })
        // Impact numbers count up.
        gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
          const text = (el.dataset.countText ??= el.textContent ?? '')
          const m = text.match(/[\d,]+(\.\d+)?/)
          if (!m) return
          const target = parseFloat(m[0].replace(/,/g, ''))
          const decimals = m[1] ? m[1].length - 1 : 0
          const obj = { v: 0 }
          gsap.to(obj, {
            v: target, duration: 2, ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            onUpdate: () => {
              el.textContent = text.replace(m[0], obj.v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }))
            },
            onComplete: () => { el.textContent = text },
          })
        })
      })

      // Desktop: pin the projects and scroll them sideways.
      mm = gsap.matchMedia()
      mm.add('(min-width: 900px)', () => {
        const section = document.querySelector<HTMLElement>('[data-hpin]')
        const track = document.querySelector<HTMLElement>('[data-htrack]')
        if (!section || !track) return
        gsap.set(track, { display: 'flex', gap: 28, width: 'max-content' })
        gsap.set(track.children, { width: 380, flex: 'none' })
        const distance = () => track.scrollWidth - (track.parentElement?.clientWidth ?? window.innerWidth)
        gsap.to(track, {
          x: () => -distance(), ease: 'none',
          scrollTrigger: { trigger: section, start: 'top top', end: () => '+=' + distance(), pin: true, scrub: 1, invalidateOnRefresh: true },
        })
        return () => gsap.set([track, ...Array.from(track.children)], { clearProps: 'all' })
      })
      ScrollTrigger.refresh()
    }

    function onAnchor(e: MouseEvent) {
      const href = (e.currentTarget as HTMLAnchorElement).getAttribute('href')
      if (!lenis || !href || href.length < 2) return
      const target = document.querySelector(href)
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target as HTMLElement, { duration: 1.4 })
    }

    const stop = () => {
      document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => { if (el.dataset.countText) el.textContent = el.dataset.countText })
      document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => a.removeEventListener('click', onAnchor))
      mm?.revert(); mm = null
      ctx?.revert(); ctx = null
      gsap.ticker.remove(tick)
      lenis?.destroy(); lenis = null
    }
    const onChange = () => { stop(); if (!mq.matches) start() }

    if (!mq.matches) start()
    mq.addEventListener('change', onChange)
    return () => { mq.removeEventListener('change', onChange); stop() }
  }, [pathname])

  return null
}
