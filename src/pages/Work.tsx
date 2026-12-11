import { useEffect, useRef, useState } from 'react'
import { Arrow, Split, useReady } from '../components/primitives'
import { img, projects, projectUrl } from '../data'
import { gsap, isTouch, prefersReduced, ScrollTrigger, useMotion } from '../lib/motion'

const faces = [...projects, ...projects] // ten faces round the ring
const step = 360 / faces.length

export default function Work() {
  const ready = useReady()
  const [current, setCurrent] = useState(0)
  const ring = useRef<HTMLDivElement>(null)
  const drag = useRef(0)
  const scrollAngle = useRef(0)

  const apply = () => {
    const a = scrollAngle.current + drag.current
    if (ring.current) ring.current.style.setProperty('--a', `${a}deg`)
    const i = ((Math.round(-a / step) % faces.length) + faces.length) % faces.length
    setCurrent(i % projects.length)
  }

  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (ready && !reduced)
        gsap
          .timeline()
          .from('.work-title .c', { yPercent: 110, stagger: 0.04, duration: 1.2, ease: 'expo.out' })
          .from('.ring-face', { opacity: 0, z: -600, stagger: 0.05, duration: 1.4, ease: 'expo.out' }, 0.2)
          .from('.work-intro > *:not(h1)', { y: 20, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'expo.out' }, 0.4)

      // Scrolling turns the ring one full revolution while the stage holds
      ScrollTrigger.create({
        trigger: '.ring-track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (s) => {
          scrollAngle.current = -s.progress * (360 - step)
          apply()
        },
      })
      if (!reduced)
        gsap.utils.toArray<HTMLElement>('.index-row').forEach((row) =>
          gsap.from(row, { '--rule': 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 90%', once: true } }),
        )
    },
    [ready],
  )

  // Drag or swipe the ring sideways
  useEffect(() => {
    const el = ring.current?.parentElement
    if (!el || prefersReduced()) return
    let startX = 0
    let base = 0
    let down = false
    let moved = false
    const onDown = (e: PointerEvent) => {
      down = true
      moved = false
      startX = e.clientX
      base = drag.current
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      if (Math.abs(e.clientX - startX) > 6) moved = true
      drag.current = base + (e.clientX - startX) * (isTouch() ? 0.35 : 0.2)
      apply()
    }
    const onUp = () => {
      if (!down) return
      down = false
      const total = scrollAngle.current + drag.current
      const snapped = Math.round(total / step) * step
      gsap.to(drag, { current: snapped - scrollAngle.current, duration: 0.8, ease: 'expo.out', onUpdate: apply })
    }
    const onClick = (e: MouseEvent) => {
      if (!moved) return
      e.preventDefault()
      e.stopPropagation()
    }
    el.addEventListener('click', onClick, true)
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    return () => {
      el.removeEventListener('click', onClick, true)
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Index rows: a photograph follows the pointer on desktop
  const preview = useRef<HTMLDivElement>(null)
  const [hover, setHover] = useState<number | null>(null)
  useEffect(() => {
    const el = preview.current
    if (!el || isTouch()) return
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    const move = (e: PointerEvent) => {
      x(e.clientX)
      y(e.clientY)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])

  const p = projects[current]
  return (
    <main id="main" tabIndex={-1} ref={ref} className="work-page">
      <section className="ring-track" aria-labelledby="work-h1">
        <div className="ring-stage">
          <div className="work-intro wrap">
            <p className="mono">No spin. Just receipts.</p>
            <h1 id="work-h1" className="work-title"><Split text="Proof of" chars /> <em><Split text="work." chars /></em></h1>
            <p>The projects below answer real conditions in Dar es Salaam, one piece of visible work at a time.</p>
          </div>
          <div className="ring-view" data-cursor="Drag">
            <div className="ring" ref={ring}>
              {faces.map((f, i) => (
                <a
                  key={i}
                  href={projectUrl(f)}
                  className={`ring-face ${i % projects.length === current ? 'is-current' : ''}`}
                  style={{ '--i': i } as React.CSSProperties}
                  tabIndex={i < projects.length ? 0 : -1}
                  aria-hidden={i >= projects.length}
                  aria-label={i < projects.length ? `Open ${f.name}` : undefined}
                  draggable={false}
                >
                  <img src={img(f.images[0])} alt="" draggable={false} />
                  <span className="mono">{f.id}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="ring-caption wrap" aria-live="polite">
            <span className="mono">{p.id} / 05 · {p.kicker}</span>
            <a href={projectUrl(p)} className="ring-name">{p.name} <Arrow /></a>
          </div>
        </div>
      </section>

      <section className="index wrap" data-header="light" aria-labelledby="index-title">
        <h2 id="index-title" className="mono">Every field note</h2>
        <ol onPointerLeave={() => setHover(null)}>
          {projects.map((x, i) => (
            <li key={x.slug} className="index-row" onPointerEnter={() => setHover(i)}>
              <a href={projectUrl(x)} data-cursor="Open">
                <span className="mono">{x.id}</span>
                <strong>{x.name}</strong>
                <span className="index-kicker">{x.kicker}</span>
                <span className="index-stat">{x.stats[0][0]} <small>{x.stats[0][1]}</small></span>
                <Arrow />
              </a>
            </li>
          ))}
        </ol>
        <div className={`index-preview ${hover !== null ? 'is-on' : ''}`} ref={preview} aria-hidden="true">
          {projects.map((x, i) => <img key={x.slug} src={img(x.images[1] ?? x.images[0])} alt="" className={hover === i ? 'is-on' : ''} loading="lazy" />)}
        </div>
      </section>
    </main>
  )
}
