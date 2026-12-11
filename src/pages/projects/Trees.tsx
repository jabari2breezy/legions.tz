import { useState } from 'react'
import { Split, useReady } from '../../components/primitives'
import { bySlug } from '../../data'
import { gsap, useMotion } from '../../lib/motion'
import { Gallery, LitPara, Next, Stats } from './Shared'

const p = bySlug('tree-planting')

const branches = [
  'M300 480 C 262 452, 222 436, 168 384',
  'M300 456 C 342 426, 392 410, 434 362',
  'M300 392 C 270 350, 240 326, 206 272',
  'M300 368 C 340 326, 372 300, 404 250',
  'M300 330 C 300 290, 300 250, 300 196',
]
const leaves: [number, number, number][] = [
  [168, 372, 74], [434, 352, 78], [206, 262, 82], [404, 240, 82], [300, 186, 92], [300, 296, 98], [244, 330, 72], [356, 318, 72], [140, 300, 50], [462, 290, 52],
]
// photographs hang as fruit, in canopy coordinates (viewBox 600 × 800)
const fruits: [number, number][] = [[168, 392], [434, 372], [206, 270], [404, 252], [300, 178], [248, 338], [356, 326]]

const cards = [
  { k: 'The partnership', t: 'With Humanitree', d: 'A Dar es Salaam organization for reforestation and environmental education, known for “Let’s Plant Hope”. Legions supplies the volunteers; Humanitree organizes and brands each event.' },
  { k: '14 October 2022 · Sea View', t: '100 coconut palms', d: 'A tribute planting for Mwalimu Julius Nyerere’s centenary. Coconut palms suit the sandy coast and live and bear fruit for decades, so the planting looks past a single season.' },
  { k: '10 August 2024 · Maboresho ya Kijani', t: '70 trees in one afternoon', d: '45 volunteers aged 16 to 22 at Muhimbili Primary School and Umoja wa Mataifa Primary School.' },
  { k: 'More than planting', t: 'Gardens, lessons, fresh paint', d: 'Gardens in unused space on both campuses, hands-on environmental education, and repainted school buildings, funded by a 9 million shilling budget with local sponsors.' },
  { k: 'Together so far', t: '170+ trees across the city', d: 'Two major projects, and Maboresho ya Kijani still growing, with more garden building and painting to come.' },
]

export default function Trees() {
  const ready = useReady()
  const [card, setCard] = useState(-1)
  const [count, setCount] = useState(0)

  const ref = useMotion<HTMLElement>(
    ({ root, reduced }) => {
      const trunk = root.querySelectorAll<SVGPathElement>('.tr-trunk, .tr-branch')
      trunk.forEach((path) => {
        const len = path.getTotalLength()
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: reduced ? 0 : len })
      })
      if (reduced) {
        setCard(4)
        setCount(170)
        return
      }
      if (ready) gsap.from('.tr-title .c', { yPercent: 110, stagger: 0.03, duration: 1.2, ease: 'expo.out', delay: 0.15 })

      const state = { n: 0 }
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: '.tr-track',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.7,
          onUpdate: (s) => setCard(s.progress < 0.08 ? -1 : Math.min(4, Math.floor((s.progress - 0.08) / 0.184))),
        },
      })
      tl.to('.tr-title, .tr-hint', { y: -60, opacity: 0, duration: 0.06 }, 0)
        .from('.tr-seed', { y: -420, duration: 0.07, ease: 'bounce.out' }, 0.02)
        .to('.tr-sky', { opacity: 1, duration: 0.8 }, 0.05)
        .from('.tr-sprout', { scale: 0, transformOrigin: '300px 700px', duration: 0.08, ease: 'back.out(2)' }, 0.1)
        .to('.tr-seed', { opacity: 0, duration: 0.03 }, 0.16)
        .to('.tr-trunk', { strokeDashoffset: 0, duration: 0.2 }, 0.2)
        .to('.tr-sprout', { opacity: 0, duration: 0.05 }, 0.3)
        .to('.tr-branch', { strokeDashoffset: 0, duration: 0.14, stagger: 0.03 }, 0.36)
        .from('.tr-leaf', { scale: 0, transformOrigin: 'center', transformBox: 'fill-box', duration: 0.12, stagger: 0.015, ease: 'back.out(1.6)' }, 0.5)
        .from('.tr-fruit', { scale: 0, rotate: -30, duration: 0.08, stagger: 0.025, ease: 'back.out(2)' }, 0.72)
        .to(state, { n: 170, duration: 0.85, onUpdate: () => setCount(Math.round(state.n)) }, 0.1)
        .to('.tr-stage', { '--sway': 1, duration: 0.2 }, 0.8)
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="project trees">
      <section className="tr-track" aria-labelledby="tr-h1">
        <div className="tr-stage">
          <div className="tr-sky" aria-hidden="true" />
          <div className="tr-top wrap">
            <span className="glass chip">{p.id} · {p.kicker}</span>
            <span className="glass chip tr-count" aria-live="off"><b>{count}</b> trees</span>
          </div>
          <h1 id="tr-h1" className="tr-title wrap"><Split text="Tree" chars /> <em><Split text="Planting" chars /></em></h1>
          <p className="tr-hint mono">Scroll to plant</p>

          <div className="tr-plant" aria-hidden="true">
            <svg viewBox="0 0 600 800" className="tr-svg">
              <defs>
                <radialGradient id="leafA" cx="35%" cy="30%"><stop offset="0" stopColor="#a6f2c3" /><stop offset="1" stopColor="#2a9d68" /></radialGradient>
                <radialGradient id="leafB" cx="35%" cy="30%"><stop offset="0" stopColor="#7be1a7" /><stop offset="1" stopColor="#1d7a55" /></radialGradient>
                <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b4330" /><stop offset="1" stopColor="#2a1d14" /></linearGradient>
              </defs>
              <path d="M40 712 Q300 660 560 712 L600 800 L0 800 Z" fill="url(#soil)" />
              <ellipse className="tr-seed" cx="300" cy="694" rx="13" ry="9" fill="#c99a62" />
              <g className="tr-sprout">
                <path d="M300 700 C300 684 300 672 300 656" stroke="#3fbf7f" strokeWidth="5" fill="none" strokeLinecap="round" />
                <path d="M300 664 C282 650 266 652 258 640 C276 636 294 644 300 664Z" fill="#7be1a7" />
                <path d="M300 660 C318 646 334 648 342 636 C324 632 306 640 300 660Z" fill="#a6f2c3" />
              </g>
              <g className="tr-wood" fill="none" stroke="#6b4a2f" strokeLinecap="round">
                <path className="tr-trunk" d="M300 704 C 298 620, 292 540, 300 450 C 304 400, 300 360, 300 300" strokeWidth="26" />
                {branches.map((d, i) => <path key={i} className="tr-branch" d={d} strokeWidth={i === 4 ? 14 : 12} />)}
              </g>
              <g className="tr-canopy">
                {leaves.map(([x, y, r], i) => <circle key={i} className="tr-leaf" cx={x} cy={y} r={r} fill={i % 2 ? 'url(#leafA)' : 'url(#leafB)'} opacity=".95" />)}
              </g>
            </svg>
            {fruits.map(([x, y], i) => (
              <figure className="tr-fruit" key={i} style={{ left: `${(x / 600) * 100}%`, top: `${(y / 800) * 100}%` }}>
                <img src={p.photos[i % p.photos.length]} alt="" />
              </figure>
            ))}
          </div>

          <div className="tr-cards" aria-live="polite">
            {cards.map((c, i) => (
              <article key={c.t} className={`tr-card glass tr-card--${i % 2 ? 'r' : 'l'} ${card === i ? 'is-on' : ''} ${card > i ? 'is-past' : ''}`} aria-hidden={card !== i}>
                <p className="mono">{c.k}</p>
                <h2>{c.t}</h2>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tr-after wrap">
        <LitPara text={p.body[1]} />
      </section>
      <Stats p={p} />
      <Gallery p={p} />
      <Next p={p} />
    </main>
  )
}
