'use client'

import { useEffect, useRef } from 'react'

const photos = ['/images/p-ramadhan.jpg', '/images/p-ujasiri.jpg', '/images/p-beach.jpg', '/images/p-tree.jpg', '/images/p-amsen.jpg', '/images/hero-legions.jpg']
const word = 'LEGIONS'

/**
 * Homepage intro, once per visit: the mark spins in, Legions' work flashes
 * through an arch, the name rises letter by letter, then the arch bursts open
 * and the whole curtain lifts to reveal the hero. Tap to skip.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    const html = document.documentElement
    if (!el || !html.classList.contains('intro-on')) return
    let tl: gsap.core.Timeline | undefined
    const done = () => {
      html.classList.remove('intro-on')
      sessionStorage.setItem('legions-intro', '1')
      window.dispatchEvent(new Event('intro:done'))
      el.remove()
    }
    import('gsap').then(({ gsap }) => {
      const q = gsap.utils.selector(el)
      const frames = q('.intro-photo')
      tl = gsap.timeline({ onComplete: done })
      tl.set(el, { autoAlpha: 1 })
        .fromTo(q('.intro-mark'), { scale: 0, rotate: -180, y: 0, autoAlpha: 1 }, { scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.6)' })
        .to(q('.intro-mark'), { y: -18, scale: 0.7, autoAlpha: 0, duration: 0.4, ease: 'power3.in' }, 0.75)
        .fromTo(q('.intro-arch'), { scaleY: 0, scale: 1, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.6, ease: 'expo.out' }, 0.85)
      frames.forEach((f, i) => {
        tl!.fromTo(f, { autoAlpha: 0, scale: 1.25 }, { autoAlpha: 1, scale: 1, duration: 0.22, ease: 'power2.out' }, 1.05 + i * 0.2)
      })
      tl.fromTo(q('.intro-letter'), { yPercent: 120, rotate: 8, autoAlpha: 1 }, { yPercent: 0, rotate: 0, duration: 0.7, ease: 'expo.out', stagger: 0.05 }, 1.1)
        .fromTo(q('.intro-line'), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'expo.inOut' }, 1.2)
        .fromTo(q('.intro-tag'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 1.7)
        .fromTo(q('.intro-count'), { innerText: 0 }, { innerText: 100, snap: { innerText: 1 }, duration: 1.9, ease: 'power2.inOut' }, 0.4)
        // burst: the arch fills the screen, the letters fly apart, the curtain lifts
        .to(q('.intro-letter'), { yPercent: -130, autoAlpha: 0, duration: 0.5, ease: 'power3.in', stagger: { each: 0.03, from: 'center' } }, 2.45)
        .to(q('.intro-tag, .intro-line, .intro-count'), { autoAlpha: 0, duration: 0.3 }, 2.45)
        .to(q('.intro-arch'), { scale: 9, duration: 1.0, ease: 'expo.in' }, 2.5)
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, 3.2)
      const skip = () => tl?.progress(1)
      el.addEventListener('click', skip, { once: true })
    })
    return () => { tl?.kill() }
  }, [])

  return (
    <div ref={root} className="intro wine" aria-hidden="true">
      <span className="intro-count">0</span>
      <img className="intro-mark" src="/images/mark-cream.png" alt="" />
      <div className="intro-stage">
        <div className="intro-arch">
          {photos.map((p) => <img key={p} className="intro-photo" src={p} alt="" />)}
        </div>
        <div className="intro-word">
          {word.split('').map((c, i) => <span key={i} className="intro-mask"><span className="intro-letter">{c}</span></span>)}
        </div>
        <span className="intro-line" />
        <span className="intro-tag">For the youth who inspire · Dar es Salaam</span>
      </div>
    </div>
  )
}
