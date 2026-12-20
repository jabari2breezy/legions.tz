'use client'

import { useEffect, useRef } from 'react'

/**
 * Homepage intro screen, once per visit: "a legion becoming one". Hundreds of
 * lights drift in from everywhere and gather into the Legions mark (touch or
 * the cursor scatters them), the name rises with project photos moving inside
 * the letters, and Enter bursts the swarm and splits the screen open.
 * Continues by itself after a few seconds. Tap Skip or press Escape to go straight in.
 */
export default function Intro() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = root.current
    const cv = canvas.current
    const html = document.documentElement
    if (!el || !cv || !html.classList.contains('intro-on')) return

    let raf = 0
    let alive = true
    let leaving = false
    let solid = false
    const logo = el.querySelector<HTMLImageElement>('.intro-logo')!
    let tl: gsap.core.Timeline | undefined
    let auto: gsap.core.Tween | undefined
    const ctx = cv.getContext('2d')!
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -9999, y: -9999 }

    type P = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; r: number; c: string; delay: number; a: number }
    let parts: P[] = []
    let W = 0, H = 0, t0 = performance.now()

    const resize = () => {
      W = window.innerWidth; H = window.innerHeight
      cv.width = W * dpr; cv.height = H * dpr
      cv.style.width = W + 'px'; cv.style.height = H + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    // Sample the mark's shape into target points.
    const build = (img: HTMLImageElement) => {
      const small = W < 720
      const size = Math.min(W * (small ? 0.6 : 0.3), H * 0.32)
      const ratio = img.naturalHeight / img.naturalWidth
      const w = Math.round(size), h = Math.round(size * ratio)
      const off = document.createElement('canvas')
      off.width = w; off.height = h
      const o = off.getContext('2d')!
      o.drawImage(img, 0, 0, w, h)
      const data = o.getImageData(0, 0, w, h).data
      const step = Math.max(3, Math.round(Math.sqrt((w * h) / (small ? 900 : 1500))))
      const cx = W / 2 - w / 2
      const cy = H * (small ? 0.27 : 0.27) - h / 2
      Object.assign(logo.style, { left: cx + 'px', top: cy + 'px', width: w + 'px', height: h + 'px' })
      const targets: [number, number][] = []
      for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
        if (data[(y * w + x) * 4 + 3] > 120) targets.push([cx + x + (Math.random() - 0.5) * 1.5, cy + y + (Math.random() - 0.5) * 1.5])
      }
      parts = targets.map(([tx, ty]) => {
        const ang = Math.random() * Math.PI * 2
        const dist = Math.max(W, H) * (0.6 + Math.random() * 0.6)
        return {
          x: W / 2 + Math.cos(ang) * dist, y: H / 2 + Math.sin(ang) * dist, tx, ty, vx: 0, vy: 0,
          r: Math.random() < 0.12 ? 2.2 : 1.1 + Math.random() * 0.9,
          c: Math.random() < 0.16 ? '243,185,201' : '255,243,214',
          delay: Math.random() * 1.1, a: 0,
        }
      })
      t0 = performance.now()
    }

    const frame = () => {
      if (!alive) return
      const t = (performance.now() - t0) / 1000
      ctx.clearRect(0, 0, W, H)
      for (const p of parts) {
        if (!leaving && t > p.delay) {
          // spring toward home, scatter away from the finger or cursor
          p.vx += (p.tx - p.x) * 0.018; p.vy += (p.ty - p.y) * 0.018
          const dx = p.x - pointer.x, dy = p.y - pointer.y, d2 = dx * dx + dy * dy
          if (d2 < 9000) { const f = (9000 - d2) / 9000 * 4.5; const d = Math.sqrt(d2) || 1; p.vx += (dx / d) * f; p.vy += (dy / d) * f }
          p.vx *= 0.86; p.vy *= 0.86
          p.a = solid ? Math.max(0, p.a - 0.06) : Math.min(1, p.a + 0.03)
        } else if (leaving) {
          p.a = Math.max(0, p.a - 0.018)
        }
        p.x += p.vx; p.y += p.vy
        ctx.globalAlpha = p.a
        ctx.fillStyle = `rgb(${p.c})`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(frame)
    }

    const finish = () => {
      alive = false
      cancelAnimationFrame(raf)
      html.classList.remove('intro-on')
      try { sessionStorage.setItem('legions-intro', '1') } catch {}
      window.dispatchEvent(new Event('intro:done'))
      el.style.display = 'none'
    }

    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY }
    const onLeave = () => { pointer.x = -9999; pointer.y = -9999 }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onMove)
    window.addEventListener('pointerup', onLeave)

    let enter = () => finish()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter') enter() }
    window.addEventListener('keydown', onKey)

    resize()
    window.addEventListener('resize', resize)

    Promise.all([
      import('gsap'),
      new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = '/images/mark-cream-hd.png' }),
    ]).then(([{ gsap }, img]) => {
      if (!alive) return
      build(img)
      frame()
      const q = gsap.utils.selector(el)
      tl = gsap.timeline()
      tl.set(el, { autoAlpha: 1 })
        // the swarm settles, then the mark turns solid with a flash of light
        .fromTo(logo, { autoAlpha: 0, scale: 1.06, filter: 'brightness(2.2) blur(6px)' }, { autoAlpha: 1, scale: 1, filter: 'brightness(1) blur(0px)', duration: 0.9, ease: 'power3.out', onStart: () => { solid = true } }, 2.3)
        .fromTo(q('.intro-flash'), { autoAlpha: 0, scale: 0.4 }, { autoAlpha: 0.9, scale: 1.4, duration: 0.35, ease: 'power2.out', yoyo: true, repeat: 1 }, 2.25)
        .fromTo(q('.intro-letter'), { yPercent: 115, rotate: 6, autoAlpha: 1 }, { yPercent: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07 }, 2.5)
        .fromTo(q('.intro-rule'), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'expo.inOut' }, 2.9)
        .fromTo(q('.intro-sub span'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08 }, 3.2)
        .fromTo(q('.intro-enter, .intro-skip'), { autoAlpha: 0, y: 16, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: 'back.out(1.7)', stagger: 0.1 }, 3.5)
      // the ring around Enter fills, then we go in on our own
      auto = gsap.fromTo(q('.intro-ring circle'), { strokeDashoffset: 176 }, { strokeDashoffset: 0, duration: 4.2, ease: 'none', delay: 3.7, onComplete: () => enter() })

      enter = () => {
        if (leaving) return
        leaving = true
        auto?.kill(); tl?.kill()
        gsap.set(logo, { autoAlpha: 0 })
        for (const p of parts) { p.a = 1; p.x = p.tx; p.y = p.ty }
        // burst: every light flies outward
        for (const p of parts) {
          const dx = p.x - W / 2, dy = p.y - H * 0.4, d = Math.hypot(dx, dy) || 1
          const f = 14 + Math.random() * 18
          p.vx = (dx / d) * f; p.vy = (dy / d) * f
        }
        gsap.timeline({ onComplete: finish })
          .to(q('.intro-content'), { scale: 1.08, autoAlpha: 0, duration: 0.6, ease: 'power3.in' })
          .to(q('.intro-half.top'), { yPercent: -100, duration: 1, ease: 'expo.inOut' }, 0.35)
          .to(q('.intro-half.bottom'), { yPercent: 100, duration: 1, ease: 'expo.inOut' }, 0.35)
          .to(cv, { autoAlpha: 0, duration: 0.5 }, 0.7)
      }
    }).catch(finish)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      tl?.kill(); auto?.kill()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      window.removeEventListener('pointerup', onLeave)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const go = () => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))

  return (
    <div ref={root} className="intro" role="dialog" aria-label="Welcome to Legions">
      <div className="intro-half top wine" />
      <div className="intro-half bottom wine" />
      <canvas ref={canvas} className="intro-canvas" aria-hidden="true" />
      <img className="intro-logo" src="/images/mark-cream-hd.png" alt="" aria-hidden="true" />
      <span className="intro-flash" aria-hidden="true" />
      <div className="intro-content">
        <h2 className="intro-name" aria-label="Legions">
          {'LEGIONS'.split('').map((c, i) => (
            <span key={i} className="intro-mask" aria-hidden="true"><span className="intro-letter">{c}</span></span>
          ))}
        </h2>
        <span className="intro-rule" />
        <p className="intro-sub"><span>For the youth</span> <span>who inspire</span> <span>·</span> <span>Dar es Salaam</span></p>
        <button type="button" className="intro-enter" onClick={go}>
          <svg className="intro-ring" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" /></svg>
          <span>Enter</span>
        </button>
      </div>
      <button type="button" className="intro-skip" onClick={go}>Skip intro</button>
    </div>
  )
}
