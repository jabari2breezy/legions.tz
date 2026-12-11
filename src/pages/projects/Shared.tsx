import { useRef } from 'react'
import { Arrow, Split } from '../../components/primitives'
import { projects, projectUrl, type Project } from '../../data'
import { gsap, rollNumber, useMotion } from '../../lib/motion'

/** Apple-style photo carousel: native snap scrolling, glass arrows, rounded frames. */
export function Gallery({ p, title = 'Project gallery', photos = p.photos }: { p: Project; title?: string; photos?: string[] }) {
  const row = useRef<HTMLDivElement>(null)
  const go = (dir: number) => {
    const el = row.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  const ref = useMotion<HTMLElement>(({ reduced }) => {
    if (reduced) return
    gsap.from('.gal-item', { y: 60, opacity: 0, stagger: 0.06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.gal-row', start: 'top 85%', once: true } })
  })
  return (
    <section className="gal" ref={ref} aria-labelledby={`gal-${p.slug}`}>
      <div className="gal-head wrap">
        <h2 id={`gal-${p.slug}`}>{title}</h2>
        <div className="gal-btns">
          <button type="button" className="glass round-btn" onClick={() => go(-1)} aria-label="Previous photos"><Arrow dir="left" /></button>
          <button type="button" className="glass round-btn" onClick={() => go(1)} aria-label="Next photos"><Arrow /></button>
        </div>
      </div>
      <div className="gal-row" ref={row} tabIndex={0} aria-label={`${p.name} photographs`}>
        {photos.map((src, i) => (
          <figure className="gal-item" key={src}>
            <img src={src} alt={`${p.name}, photograph ${i + 1}`} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Stats({ p, light = false }: { p: Project; light?: boolean }) {
  const ref = useMotion<HTMLElement>(({ reduced }) => {
    gsap.utils.toArray<HTMLElement>('.st strong').forEach((n) => !reduced && rollNumber(n, n))
    if (!reduced) gsap.from('.st', { y: 40, opacity: 0, stagger: 0.08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.stats-row', start: 'top 85%', once: true } })
  })
  return (
    <section className={`stats-row wrap ${light ? 'is-light' : ''}`} ref={ref} aria-label="In numbers" {...(light ? { 'data-header': 'light' } : {})}>
      {p.stats.map(([n, l]) => (
        <div className={`st glass ${light ? 'glass--light' : ''}`} key={l}>
          <strong data-value={n}>{n}</strong>
          <span>{l}</span>
        </div>
      ))}
    </section>
  )
}

export function Next({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length]
  const ref = useMotion<HTMLElement>(({ reduced }) => {
    if (reduced) return
    gsap.fromTo('.p-next-frame img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.p-next', start: 'top bottom', end: 'bottom bottom', scrub: true } })
    gsap.from('.p-next-title .c', { yPercent: 110, stagger: 0.02, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.p-next', start: 'top 60%', once: true } })
  })
  return (
    <section className="p-next" ref={ref} aria-label="Next project">
      <a href={projectUrl(next)} data-cursor="Next" data-label={next.name} data-flip>
        <span className="mono">Next field note — {next.id}</span>
        <span className="p-next-title"><Split text={next.name} chars /></span>
        <span className="p-next-frame"><img src={next.hero} alt="" loading="lazy" data-flip-img /></span>
        <span className="p-next-cta">Read the project <Arrow /></span>
      </a>
    </section>
  )
}

/** A paragraph whose words light up as it passes through the screen. */
export function LitPara({ text, className = '' }: { text: string; className?: string }) {
  const ref = useMotion<HTMLParagraphElement>(({ root, reduced }) => {
    if (reduced) return
    gsap.fromTo(root.querySelectorAll('.wi'), { opacity: 0.16 }, { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: root, start: 'top 82%', end: 'bottom 50%', scrub: true } })
  })
  return (
    <p ref={ref} className={`lit ${className}`}>
      <Split text={text} />
    </p>
  )
}

export function Meta({ p }: { p: Project }) {
  return (
    <div className="pmeta">
      <span className="glass chip">{p.id} · {p.kicker}</span>
    </div>
  )
}
