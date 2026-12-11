import { useEffect } from 'react'
import Hero3D from '../components/Hero3D'
import { Arrow, Magnetic, Mark, Split, useReady } from '../components/primitives'
import { causes, impact, projects, projectUrl } from '../data'
import { gsap, rollNumber, scrollToEl, ScrollTrigger, useMotion } from '../lib/motion'

const statement =
  'Legions is a youth-led collective turning care into practical work across Dar es Salaam: meals, shade, safer coastlines, and more welcoming places to heal.'


export default function Home() {
  const ready = useReady()
  const ref = useMotion<HTMLElement>(
    ({ reduced, mm }) => {
      if (reduced) return
      // Hero entrance, once the loader has lifted
      if (ready) {
        gsap
          .timeline({ delay: 0.1 })
          .from('.hero-word .c', { yPercent: 110, rotate: 6, duration: 1.4, stagger: 0.06, ease: 'expo.out' })
          .from('.hero-tag .wi', { yPercent: 110, duration: 1, stagger: 0.05, ease: 'expo.out' }, '-=1.1')
          .from('.hero-top > *, .hero-foot > *', { y: 20, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=.9')
      }
      // Hero scroll: the wordmark parts around the mark as it fans out in depth
      const chars = gsap.utils.toArray<HTMLElement>('.hero-word .c')
      const hero = gsap.timeline({ scrollTrigger: { trigger: '.hero-track', start: 'top top', end: 'bottom bottom', scrub: 0.8 } })
      chars.forEach((c, i) => hero.to(c, { xPercent: (i - (chars.length - 1) / 2) * 70, yPercent: -20 - Math.abs(i - 3) * 12, opacity: 0, ease: 'none' }, 0))
      hero
        .to('.hero-tag, .hero-cta', { y: -120, opacity: 0, ease: 'none' }, 0)
        .to('.hero-foot', { opacity: 0, ease: 'none' }, 0)
        .to('.hero-veil', { opacity: 1, ease: 'none', duration: 0.3 }, 0.7)

      // Statement: an iris opens onto paper, then each word lights up in reading order
      const words = gsap.utils.toArray<HTMLElement>('.statement-body .wi')
      gsap
        .timeline({ scrollTrigger: { trigger: '.statement-track', start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .fromTo('.statement-stage', { clipPath: 'circle(6% at 50% 55%)' }, { clipPath: 'circle(80% at 50% 55%)', ease: 'power2.inOut', duration: 0.3 })
        .from('.statement-head .wi', { yPercent: 110, stagger: 0.02, duration: 0.12, ease: 'power3.out' }, 0.18)
        .fromTo(words, { opacity: 0.12 }, { opacity: 1, stagger: 0.5 / words.length, duration: 0.05, ease: 'none' }, 0.3)
        .from('.statement-mark', { rotate: -90, scale: 0.6, opacity: 0, duration: 0.4, ease: 'power2.out' }, 0.3)

      // Marquee speeds up and leans with scroll velocity
      const strip = document.querySelector<HTMLElement>('.marquee-strip')
      if (strip) {
        const loop = gsap.to(strip, { xPercent: -50, repeat: -1, duration: 28, ease: 'none' })
        const skew = gsap.quickTo(strip, 'skewX', { duration: 0.5, ease: 'power3' })
        ScrollTrigger.create({
          trigger: '.marquee',
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (s) => {
            const v = s.getVelocity()
            loop.timeScale(1 + Math.min(Math.abs(v) / 300, 5) * (v < 0 ? -1 : 1))
            skew(gsap.utils.clamp(-12, 12, v / -150))
          },
        })
      }

      // Field notes: horizontal gallery on wide screens, stacked deck on phones
      mm.add('(min-width: 900px)', () => {
        const track = document.querySelector<HTMLElement>('.notes-track')
        if (!track) return
        const dist = () => track.scrollWidth - innerWidth
        const tween = gsap.to(track, {
          x: () => -dist(),
          ease: 'none',
          scrollTrigger: { trigger: '.notes', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 0.8, invalidateOnRefresh: true },
        })
        gsap.to('.notes-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.notes', start: 'top top', end: () => '+=' + dist(), scrub: true } })
        gsap.utils.toArray<HTMLElement>('.note').forEach((note) => {
          gsap.fromTo(note.querySelector('img'), { xPercent: -12 }, { xPercent: 12, ease: 'none', scrollTrigger: { trigger: note, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } })
          gsap.from(note.querySelector('.note-frame'), { clipPath: 'inset(12% 18% 12% 18%)', ease: 'none', scrollTrigger: { trigger: note, containerAnimation: tween, start: 'left 95%', end: 'left 35%', scrub: true } })
          gsap.from(note.querySelectorAll('.note-copy > *'), { y: 40, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'expo.out', scrollTrigger: { trigger: note, containerAnimation: tween, start: 'left 60%', toggleActions: 'play none none reverse' } })
        })
      })
      mm.add('(max-width: 899px)', () => {
        const cards = gsap.utils.toArray<HTMLElement>('.note')
        cards.forEach((card, i) => {
          const next = cards[i + 1]
          if (!next) return
          gsap.to(card.querySelector('.note-inner'), { scale: 0.88, opacity: 0.35, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 12%', scrub: true } })
        })
        cards.forEach((card) => gsap.fromTo(card.querySelector('img'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 12%', scrub: true } }))
      })

      gsap.from('.cause', { x: -40, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.causes-list', start: 'top 80%', once: true } })
      gsap.from('.impact', { y: 60, opacity: 0, rotateX: -25, transformPerspective: 900, stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.impact-grid', start: 'top 85%', once: true } })
      // Ledger rows draw their rule, then the figures roll
      gsap.utils.toArray<HTMLElement>(".impact").forEach((row) => {
        gsap.from(row, { '--rule': 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 88%', once: true } })
        const n = row.querySelector<HTMLElement>('strong')
        if (n) rollNumber(n, row)
      })
      gsap.utils.toArray<HTMLElement>('.ledger-head').forEach((h) => gsap.from(h.querySelectorAll('.wi'), { yPercent: 110, stagger: 0.05, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 80%', once: true } }))

      // Join: the type climbs out of its mask, the mark turns with the scroll
      gsap.from('.join-head .wi', { yPercent: 110, stagger: 0.06, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.join', start: 'top 65%', once: true } })
      gsap.fromTo('.join-mark', { rotate: -40, scale: 0.8 }, { rotate: 30, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.join', start: 'top bottom', end: 'bottom top', scrub: true } })
    },
    [ready],
  )

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => clearTimeout(id)
  }, [])

  return (
    <main id="main" tabIndex={-1} ref={ref} className="home">
      <section className="hero-track" aria-label="Legions">
        <div className="hero-stage">
          <div className="hero-ground" aria-hidden="true" />
          <Hero3D pose="home" trigger=".hero-track" />
          <div className="hero-veil" aria-hidden="true" />
          <div className="hero-top">
            <span className="mono">Dar es Salaam, Tanzania</span>
            <span className="mono">Care in motion · 2022 — now</span>
          </div>
          <div className="hero-copy">
            <h1 className="hero-word"><Split text="LEGIONS" chars /></h1>
            <p className="hero-tag"><Split text="For the youth who inspire." /></p>
            <a href="#work" className="hero-cta" onClick={(e) => { e.preventDefault(); scrollToEl('#work') }}>
              <span>Enter the field notes</span>
              <Arrow dir="down" />
            </a>
          </div>
          <div className="hero-foot">
            <span className="mono">01 / 05 field notes</span>
            <span className="scroll-cue mono">Scroll to witness<i /></span>
          </div>
        </div>
      </section>

      <section className="statement-track" data-header="light" aria-labelledby="why">
        <div className="statement-stage">
          <div className="statement-inner wrap">
            <p className="mono">Why this work exists</p>
            <h2 id="why" className="statement-head">
              <Split text="Visible needs." />
              <br />
              <em><Split text="Direct action." /></em>
            </h2>
            <p className="statement-body"><Split text={statement} /></p>
            <Mark className="statement-mark" />
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-strip">
          {[0, 1].map((k) => (
            <span key={k}>
              Meals <Mark /> Shade <Mark /> <em>Safer coastlines</em> <Mark /> Places to heal <Mark />
            </span>
          ))}
        </div>
      </div>

      <section className="notes" id="work" aria-labelledby="work-title">
        <div className="notes-track">
          <header className="notes-intro">
            <p className="mono">Five field notes from Dar es Salaam</p>
            <h2 id="work-title">Proof of <em>work.</em></h2>
            <p>Open a project when you want the full story. The index stays deliberately brief.</p>
            <div className="notes-progress" aria-hidden="true"><i /></div>
          </header>
          {projects.map((p) => (
            <article className="note" key={p.slug}>
              <a className="note-inner" data-flip href={projectUrl(p)} data-cursor="Open" data-label={p.name}>
                <div className="note-frame">
                  <img src={p.hero} alt={`${p.name}, Legions volunteers at work`} loading="lazy" />
                </div>
                <span className="note-index" aria-hidden="true">{p.id}</span>
                <div className="note-copy">
                  <p className="mono">{p.kicker}</p>
                  <h3>{p.name}</h3>
                  <p className="note-intro">{p.intro}</p>
                  <dl className="note-stats">
                    {p.stats.slice(0, 2).map(([n, l]) => (
                      <div key={l}><dt>{l}</dt><dd>{n}</dd></div>
                    ))}
                  </dl>
                  <span className="note-cta">Read the project <Arrow /></span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="causes wrap" data-header="light" aria-labelledby="causes-title">
        <div className="causes-side">
          <p className="mono">What we do</p>
          <h2 id="causes-title" className="ledger-head"><Split text="Our" /> <em><Split text="causes." /></em></h2>
          <p>Legions has worked across the causes our city needs most.</p>
        </div>
        <ul className="causes-list">
          {causes.map((c, i) => (
            <li className="cause" key={c}><span className="mono">0{i + 1}</span>{c}</li>
          ))}
        </ul>
      </section>

      <section className="ledger wrap" data-header="light" aria-labelledby="ledger-title">
        <div className="ledger-side">
          <p className="mono">No spin. Just receipts.</p>
          <h2 id="ledger-title" className="ledger-head"><Split text="Impact by" /><br /><em><Split text="the numbers." /></em></h2>
          <a href="/work" className="ulink">See every field note <Arrow /></a>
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

      <section className="join" aria-labelledby="join-title">
        <Mark className="join-mark" />
        <div className="wrap join-inner">
          <p className="mono">Find your place at Legions</p>
          <h2 id="join-title" className="join-head"><Split text="Bring hands," /><br /><em><Split text="not status." /></em></h2>
          <p>Whether you have an afternoon or a standing weekly commitment, there’s a place for you here.</p>
          <Magnetic href="/get-involved" className="pill--light">Get involved <Arrow /></Magnetic>
        </div>
      </section>
    </main>
  )
}
