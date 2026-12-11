import { useState } from 'react'
import Hero3D from '../components/Hero3D'
import { Arrow, Magnetic, Split, useReady } from '../components/primitives'
import { causes, impact, projects } from '../data'
import Partners from '../components/Partners'
import { gsap, rollNumber, useMotion } from '../lib/motion'

const story = [
  'Legions began in 2022, when a small group of students decided they didn’t want to wait until they were “old enough” to make a difference. What started as a few friends helping out around their neighborhood has grown into a group that shows up wherever the need is greatest, from food drives during Ramadhan to renovating housing for cancer patients.',
  'We believe every person, regardless of age, has something to give. Our members give their time because they want their community to be better, not because anyone is asking them to. Some of us join for a single project and stay for years. Others show up for one afternoon and that’s exactly the kind of help we need too. There’s no minimum commitment to care about your city.',
  'What ties every project together is the same standard: we do the work ourselves, we track every shilling, and we measure ourselves by what actually got done, not by what we said we’d do.',
]
const values: [string, string][] = [
  ['Transparency.', 'Every donation is tracked from the moment it comes in to the moment it’s spent, and any member or donor can ask to see exactly where it went.'],
  ['Action.', 'We measure ourselves by what we’ve done, not by what we’ve planned to do. A project isn’t finished until the work is visible.'],
  ['Opportunity for everyone.', 'You don’t need years of experience, a title, or a certain age to help someone today. Some of our most active members joined as high schoolers with no volunteering background at all.'],
  ['Community first.', 'Every project we take on responds to something real in Dar es Salaam.'],
]
const tunnel = projects.flatMap((p) => p.photos.slice(2, 4)).slice(0, 9)

export default function About() {
  const ready = useReady()
  const [open, setOpen] = useState(0)
  const ref = useMotion<HTMLElement>(
    ({ reduced, mm }) => {
      if (reduced) return
      if (ready)
        gsap
          .timeline({ delay: 0.1 })
          .from('.about-hero h1 .wi', { yPercent: 110, stagger: 0.07, duration: 1.3, ease: 'expo.out' })
          .from('.about-hero .lede, .about-hero .mono', { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, '-=.9')
      gsap.to('.about-hero-copy', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.about-hero-track', start: 'top top', end: 'bottom bottom', scrub: true } })

      // Story: each paragraph lights up as it crosses the middle of the screen
      gsap.utils.toArray<HTMLElement>('.story-para').forEach((para) =>
        gsap.fromTo(para, { opacity: 0.18 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: para, start: 'top 75%', end: 'top 40%', scrub: true } }),
      )
      mm.add('(min-width: 900px)', () => {
        gsap.from('.story-year .c', { yPercent: 110, stagger: 0.06, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.story', start: 'top 70%', once: true } })
      })

      gsap.from('.cause', { x: -40, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.causes-list', start: 'top 80%', once: true } })
      gsap.from('.impact', { y: 60, opacity: 0, stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.impact-grid', start: 'top 85%', once: true } })
      gsap.utils.toArray<HTMLElement>('.impact strong').forEach((n) => rollNumber(n, n))
      gsap.from('.value', { '--rule': 0, duration: 1.2, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.values', start: 'top 75%', once: true } })

      // How we're run: photographs fly past in depth around the statement
      const shots = gsap.utils.toArray<HTMLElement>('.depth-shot')
      const tl = gsap.timeline({ scrollTrigger: { trigger: '.depth-track', start: 'top top', end: 'bottom bottom', scrub: 0.8 } })
      shots.forEach((s, i) => {
        tl.fromTo(s, { z: -2600 + i * 120, opacity: 0 }, { z: 900, opacity: 1, ease: 'none', duration: 1 }, i * 0.12)
        tl.to(s, { opacity: 0, duration: 0.15, ease: 'none' }, i * 0.12 + 0.85)
      })
      tl.from('.depth-copy .wi', { yPercent: 110, stagger: 0.03, duration: 0.25, ease: 'power3.out' }, 0.15)
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="about">
      <section className="about-hero-track" aria-labelledby="about-title">
        <div className="about-hero">
          <Hero3D pose="about" trigger=".about-hero-track" />
          <div className="about-hero-copy wrap">
            <p className="mono">Who we are</p>
            <h1 id="about-title"><Split text="Hands in." /><br /><em><Split text="Overhead out." /></em></h1>
            <p className="lede">Students, graduates, and young professionals putting their hands where the problem is. No hierarchy. No waiting on permission.</p>
          </div>
        </div>
      </section>

      <section className="story wrap" data-header="light" aria-labelledby="story-title">
        <div className="story-side">
          <p className="mono">Since</p>
          <h2 id="story-title" className="story-h">Our <em>story</em></h2>
          <p className="story-year" aria-hidden="true"><Split text="2022" chars /></p>
        </div>
        <div className="story-paras">
          {story.map((s, i) => (
            <p className="story-para" key={i}>
              <span className="mono">0{i + 1}</span>
              {s}
            </p>
          ))}
        </div>
      </section>

      <section className="values wrap" aria-labelledby="values-title">
        <h2 id="values-title">Our <em>values</em></h2>
        <ul>
          {values.map(([t, d], i) => (
            <li key={t} className={`value ${open === i ? 'is-open' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}>
              <h3>
                <button type="button" aria-expanded={open === i} aria-controls={`value-${i}`} onClick={() => setOpen(i)}>
                  <span className="mono">0{i + 1}</span>
                  <span className="value-title">{t}</span>
                  <span className="value-plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="value-body" id={`value-${i}`} role="region">
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="causes wrap" data-header="light" aria-labelledby="ab-causes">
        <div className="causes-side">
          <p className="mono">What we do</p>
          <h2 id="ab-causes" className="ledger-head"><Split text="Our" /> <em><Split text="causes." /></em></h2>
          <p>Legions has worked across the causes our city needs most.</p>
        </div>
        <ul className="causes-list">
          {causes.map((c, i) => <li className="cause" key={c}><span className="mono">0{i + 1}</span>{c}</li>)}
        </ul>
      </section>

      <section className="ledger wrap" data-header="light" aria-labelledby="ab-impact">
        <div className="ledger-side">
          <p className="mono">No spin. Just receipts.</p>
          <h2 id="ab-impact" className="ledger-head"><Split text="Impact by" /><br /><em><Split text="the numbers." /></em></h2>
        </div>
        <ol className="impact-grid">
          {impact.map((it) => (
            <li className="impact glass glass--light" key={it.label}>
              <a href={it.href}>
                <strong data-value={it.n}>{it.n}</strong>{it.unit && <b className="impact-unit">{it.unit}</b>}
                <span>{it.label}</span>
                <Arrow dir="up-right" />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <Partners />

      <section className="depth-track" aria-labelledby="run-title">
        <div className="depth-stage">
          <div className="depth-space" aria-hidden="true">
            {tunnel.map((src, i) => (
              <figure className="depth-shot" key={src} style={{ '--x': `${[-38, 36, -34, 40, -42, 34, -36, 38, -40][i]}vw`, '--y': `${[-24, 20, 28, -26, 6, -30, 30, -4, -10][i]}vh` } as React.CSSProperties}>
                <img src={src} alt="" loading="lazy" />
              </figure>
            ))}
          </div>
          <div className="depth-copy wrap">
            <p className="mono">How we’re run</p>
            <h2 id="run-title"><Split text="No paid staff." /><br /><em><Split text="Just people who show up." /></em></h2>
            <p>Legions has no paid staff and no office. Every project is planned and carried out by members, funded by donations raised through our own networks, and completed by people who show up in person to do the physical work themselves.</p>
            <Magnetic href="/get-involved" className="pill--light">Get involved <Arrow /></Magnetic>
          </div>
        </div>
      </section>
    </main>
  )
}
