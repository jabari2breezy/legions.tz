import { useState } from 'react'
import { Arrow, Split, useReady } from '../components/primitives'
import { img, projects, projectUrl, type Project as P } from '../data'
import { gsap, rollNumber, ScrollTrigger, useMotion } from '../lib/motion'

export default function Project({ p }: { p: P }) {
  const ready = useReady()
  const index = projects.indexOf(p)
  const next = projects[(index + 1) % projects.length]
  const [active, setActive] = useState(0)

  const ref = useMotion<HTMLElement>(
    ({ reduced, mm }) => {
      if (reduced) return
      if (ready)
        gsap
          .timeline()
          .from('.ph-frame', { clipPath: 'inset(18% 22% 18% 22% round 4px)', duration: 1.6, ease: 'expo.inOut' })
          .from('.ph-frame img', { scale: 1.4, duration: 1.8, ease: 'expo.out' }, 0)
          .from('.ph-title .c', { yPercent: 110, duration: 1.1, stagger: 0.025, ease: 'expo.out' }, 0.7)
          .from('.ph-meta > *', { y: 20, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, 0.9)

      gsap.to('.ph-frame img', { yPercent: 18, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.ph', start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.ph-shade', { opacity: 0.85, ease: 'none', scrollTrigger: { trigger: '.ph', start: 'top top', end: 'bottom top', scrub: true } })

      const words = gsap.utils.toArray<HTMLElement>('.p-intro .wi')
      gsap.fromTo(words, { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.p-intro', start: 'top 80%', end: 'bottom 45%', scrub: true } })

      // Chapters: on wide screens the photo frame holds while each paragraph takes its turn
      mm.add('(min-width: 900px)', () => {
        const chs = gsap.utils.toArray<HTMLElement>('.chapter')
        chs.forEach((ch, i) =>
          ScrollTrigger.create({
            trigger: ch,
            start: i === 0 ? 'top bottom' : 'top 62%',
            endTrigger: chs[i + 1] ?? ch,
            end: chs[i + 1] ? 'top 62%' : 'bottom top',
            onToggle: (s) => s.isActive && setActive(i),
          }),
        )
      })

      gsap.utils.toArray<HTMLElement>('.p-stats strong').forEach((n) => rollNumber(n, n))
      gsap.from('.p-stats > div', { '--rule': 0, duration: 1.2, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.p-stats', start: 'top 85%', once: true } })

      mm.add('(min-width: 900px)', () => {
        const strip = document.querySelector<HTMLElement>('.p-gallery-strip')
        if (!strip) return
        const dist = () => Math.max(0, strip.scrollWidth - innerWidth + 80)
        gsap.to(strip, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.p-gallery', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true } })
      })

      gsap.fromTo('.p-next-frame img', { scale: 1.3, yPercent: -10 }, { scale: 1, yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.p-next', start: 'top bottom', end: 'bottom bottom', scrub: true } })
      gsap.from('.p-next-title .c', { yPercent: 110, stagger: 0.02, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.p-next', start: 'top 60%', once: true } })
    },
    [ready, p.slug],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="project" key={p.slug}>
      <section className="ph" aria-labelledby="ph-title">
        <div className="ph-frame">
          <img src={img(p.images[0])} alt={`${p.name}`} />
          <div className="ph-shade" />
        </div>
        <div className="ph-meta wrap">
          <span className="mono">{p.id} — {p.kicker}</span>
          <span className="mono">Field note {index + 1} of {projects.length}</span>
        </div>
        <h1 id="ph-title" className="ph-title wrap"><Split text={p.name} chars /></h1>
      </section>

      <section className="p-intro wrap" aria-label="Summary">
        <p><Split text={p.intro} /></p>
      </section>

      <section className="chapters wrap" aria-label="The story">
        <div className="chapter-frame" aria-hidden="true">
          {p.body.map((_, i) => {
            const src = p.images[(i + 1) % p.images.length]
            return <img key={i} src={img(src)} alt="" className={i === active ? 'is-active' : ''} loading="lazy" />
          })}
          <span className="chapter-count mono">{String(active + 1).padStart(2, '0')} / {String(p.body.length).padStart(2, '0')}</span>
        </div>
        <ol className="chapter-list">
          {p.body.map((para, i) => (
            <li className={`chapter ${i === active ? 'is-active' : ''}`} key={i}>
              <img className="chapter-thumb" src={img(p.images[(i + 1) % p.images.length])} alt="" loading="lazy" />
              <span className="mono">Chapter {String(i + 1).padStart(2, '0')}</span>
              <p>{para}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="p-stats wrap" aria-label="In numbers">
        {p.stats.map(([n, l]) => (
          <div key={l}>
            <strong data-value={n}>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </section>

      <section className="p-gallery" data-header="light" aria-labelledby="gallery-title">
        <div className="p-gallery-strip">
          <h2 id="gallery-title" className="p-gallery-title">Project <em>gallery</em></h2>
          {p.images.map((x, i) => (
            <figure key={x} className={`p-shot p-shot--${i % 3}`}>
              <img src={img(x)} alt={`${p.name} ${i + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="p-next" aria-label="Next project">
        <a href={projectUrl(next)} data-cursor="Next" data-label={next.name}>
          <span className="mono">Next field note — {next.id}</span>
          <span className="p-next-title"><Split text={next.name} chars /></span>
          <span className="p-next-frame"><img src={img(next.images[0])} alt="" loading="lazy" /></span>
          <span className="p-next-cta">Read the project <Arrow /></span>
        </a>
      </section>
    </main>
  )
}
