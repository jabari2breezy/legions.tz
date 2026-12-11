import { useState } from 'react'
import { Split, useReady } from '../../components/primitives'
import { bySlug } from '../../data'
import { gsap, useMotion } from '../../lib/motion'
import { Gallery, Next, Stats } from './Shared'

const p = bySlug('coastal-beach-cleanups')

const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
const kinds = ['bottle', 'can', 'bag', 'cup', 'cap', 'bottle', 'straw', 'bag'] as const
// litter scattered over the sand (percent of the stage)
const litter = Array.from({ length: 42 }, (_, i) => ({
  kind: kinds[i % kinds.length],
  x: 4 + rand(i) * 90,
  y: 64 + rand(i + 50) * 30,
  r: (rand(i + 90) - 0.5) * 120,
  s: 0.7 + rand(i + 20) * 0.7,
}))

function Trash({ kind }: { kind: (typeof kinds)[number] }) {
  switch (kind) {
    case 'bottle':
      return <svg viewBox="0 0 20 48"><rect x="4" y="12" width="12" height="34" rx="5" fill="#bfe9ff" fillOpacity=".75" stroke="#7cc6ee" /><rect x="7" y="4" width="6" height="9" rx="2" fill="#2d6bff" /><rect x="4" y="22" width="12" height="9" fill="#ff6b6b" fillOpacity=".8" /></svg>
    case 'can':
      return <svg viewBox="0 0 22 34"><rect x="2" y="3" width="18" height="29" rx="4" fill="#d7dee8" /><rect x="2" y="12" width="18" height="10" fill="#e04848" /></svg>
    case 'bag':
      return <svg viewBox="0 0 40 30"><path d="M3 10 Q10 2 20 6 T37 8 L33 27 Q20 31 7 26 Z" fill="#ffffff" fillOpacity=".55" stroke="#ffffff" strokeOpacity=".8" /></svg>
    case 'cup':
      return <svg viewBox="0 0 24 28"><path d="M2 3h20l-3 23H5z" fill="#fff4dc" stroke="#e8c98a" /></svg>
    case 'cap':
      return <svg viewBox="0 0 14 14"><circle cx="7" cy="7" r="6" fill="#f0ca62" /></svg>
    default:
      return <svg viewBox="0 0 40 8"><rect x="1" y="2" width="38" height="4" rx="2" fill="#ff8fb1" /></svg>
  }
}

const facts = [
  { k: 'Since 2023 · with Nipe Fagio', t: 'Back on the coast every year', d: '2023, 2024, 2025 and 2026, with over 100 volunteers every year.' },
  { k: 'Why one bottle matters', t: 'One bottle, thousands of pieces', d: 'One 500 ml PET bottle or plastic bag left on a shore can fragment into thousands of secondary microplastics over a few years.' },
  { k: 'Who it protects', t: 'Turtles, birds and crabs', d: 'Clearing the shore before plastic breaks down protects the marine life that shares the coastline our members grew up on.' },
  { k: 'A dramatic, immediate drop', t: '0.6 fewer items on every square metre', d: 'Removing around 12,000 items across a 1 km × 20 m beach (20,000 m²) cuts litter density by 0.6 items per square metre.' },
]

export default function Beach() {
  const ready = useReady()
  const [kg, setKg] = useState(0)
  const [fact, setFact] = useState(-1)

  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (reduced) {
        setKg(500)
        setFact(3)
        gsap.set('.bc-item', { autoAlpha: 0 })
        return
      }
      if (ready) gsap.from('.bc-title .c', { yPercent: 110, stagger: 0.025, duration: 1.2, ease: 'expo.out', delay: 0.15 })
      const items = gsap.utils.toArray<HTMLElement>('.bc-item')
      const state = { kg: 0 }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.bc-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (s) => setFact(s.progress < 0.1 ? -1 : s.progress > 0.86 ? 4 : Math.min(3, Math.floor((s.progress - 0.1) / 0.19))),
        },
      })
      tl.to('.bc-title, .bc-hint', { y: -50, opacity: 0, duration: 0.06 }, 0)
      // each piece lifts toward the bag counter and vanishes, in a shuffled order
      items
        .map((el, i) => ({ el, o: rand(i + 300) }))
        .sort((a, b) => a.o - b.o)
        .forEach(({ el }, i) => {
          tl.to(el, { y: '-=60', scale: 0, opacity: 0, rotate: '+=120', duration: 0.05, ease: 'power2.in' }, 0.06 + (i / items.length) * 0.72)
        })
      tl.to(state, { kg: 500, duration: 0.78, onUpdate: () => setKg(Math.round(state.kg)) }, 0.06)
        .to('.bc-gauge i', { scaleX: 0.12, duration: 0.78 }, 0.06)
        .to('.bc-sand', { filter: 'saturate(1.15) brightness(1.08)', duration: 0.78 }, 0.06)
        .from('.bc-life', { y: 30, opacity: 0, stagger: 0.04, duration: 0.08, ease: 'back.out(2)' }, 0.5)
        .to('.bc-turtle', { x: '18vw', y: '-6vh', duration: 0.3 }, 0.58)
        .to('.bc-finale', { autoAlpha: 1, duration: 0.08 }, 0.88)
        .from('.bc-finale .wi', { yPercent: 110, stagger: 0.01, duration: 0.06 }, 0.9)
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="project beach">
      <section className="bc-track" aria-labelledby="bc-h1">
        <div className="bc-stage">
          <div className="bc-sky" aria-hidden="true" />
          <div className="bc-sun" aria-hidden="true" />
          <svg className="bc-sea" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
            <path className="bc-wave bc-wave--a" d="M0 60 Q150 30 300 60 T600 60 T900 60 T1200 60 V200 H0Z" />
            <path className="bc-wave bc-wave--b" d="M0 90 Q150 60 300 90 T600 90 T900 90 T1200 90 V200 H0Z" />
            <path className="bc-foam" d="M0 150 Q150 128 300 150 T600 150 T900 150 T1200 150 V200 H0Z" />
          </svg>
          <div className="bc-sand" aria-hidden="true" />
          <div className="bc-litter" aria-hidden="true">
            {litter.map((t, i) => (
              <span key={i} className={`bc-item bc-item--${t.kind}`} style={{ left: `${t.x}%`, top: `${t.y}%`, rotate: `${t.r}deg`, scale: String(t.s) }}>
                <Trash kind={t.kind} />
              </span>
            ))}
            <span className="bc-life bc-turtle">
              <svg viewBox="0 0 60 40"><ellipse cx="30" cy="22" rx="18" ry="13" fill="#2a9d68" /><path d="M20 14 l6 8 l8 -8 l8 8" stroke="#1d7a55" strokeWidth="2" fill="none" /><circle cx="51" cy="20" r="6" fill="#7be1a7" /><ellipse cx="14" cy="32" rx="6" ry="3" fill="#7be1a7" /><ellipse cx="44" cy="33" rx="6" ry="3" fill="#7be1a7" /><ellipse cx="14" cy="11" rx="6" ry="3" fill="#7be1a7" /><ellipse cx="44" cy="10" rx="6" ry="3" fill="#7be1a7" /></svg>
            </span>
            <span className="bc-life bc-crab">
              <svg viewBox="0 0 60 36"><ellipse cx="30" cy="22" rx="14" ry="9" fill="#ff7a5c" /><path d="M16 20 L6 12 M44 20 L54 12 M18 26 L8 32 M42 26 L52 32" stroke="#ff7a5c" strokeWidth="3" strokeLinecap="round" /><circle cx="5" cy="10" r="5" fill="#ff7a5c" /><circle cx="55" cy="10" r="5" fill="#ff7a5c" /><circle cx="26" cy="14" r="2" fill="#041534" /><circle cx="34" cy="14" r="2" fill="#041534" /></svg>
            </span>
            <span className="bc-life bc-bird">
              <svg viewBox="0 0 60 30"><path d="M2 18 Q16 2 30 16 Q44 2 58 18" stroke="#f7fbff" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
            </span>
          </div>

          <div className="bc-top wrap">
            <span className="glass chip">{p.id} · {p.kicker}</span>
            <div className="glass bc-meter">
              <span className="mono">Cleared</span>
              <b>{kg} kg</b>
              <span className="bc-gauge" aria-hidden="true"><i /></span>
              <small>{kg < 150 ? 'Extremely dirty' : kg < 300 ? 'Dirty' : kg < 450 ? 'Moderate' : 'Clean'}</small>
            </div>
          </div>
          <h1 id="bc-h1" className="bc-title wrap"><Split text="Coastal Beach" chars /><br /><em><Split text="Cleanups" chars /></em></h1>
          <p className="bc-hint mono">Scroll to clear the beach</p>

          <div className="bc-facts" aria-live="polite">
            {facts.map((f, i) => (
              <article key={f.t} className={`bc-fact glass ${fact === i ? 'is-on' : ''}`} aria-hidden={fact !== i}>
                <p className="mono">{f.k}</p>
                <h2>{f.t}</h2>
                <p>{f.d}</p>
              </article>
            ))}
          </div>

          <div className="bc-finale">
            <img src={p.hero} alt="Legions volunteers in high-visibility vests on the beach" />
            <div className="bc-finale-copy wrap">
              <p className="mono">You just scrolled through it</p>
              <h2><Split text="That was 0.5 tonnes" /><br /><em><Split text="of trash you just cleared." /></em></h2>
              <p><Split text="Half a metric tonne off the coast, by more than 100 volunteers a year." /></p>
            </div>
          </div>
        </div>
      </section>

      <Stats p={p} light />
      <Gallery p={p} />
      <Next p={p} />
    </main>
  )
}
