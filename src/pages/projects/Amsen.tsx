import { useEffect, useRef, useState } from 'react'
import { Split, useReady } from '../../components/primitives'
import { bySlug } from '../../data'
import { gsap, isTouch, prefersReduced, ScrollTrigger, useMotion } from '../../lib/motion'
import { Gallery, LitPara, Next, Stats } from './Shared'

const p = bySlug('amsen-special-needs-visits')

const glyphs: Record<string, string[]> = {
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#', '#...#', '#...#'],
}
const tones = ['#62f0d3', '#72adff', '#f0ca62', '#7be1a7', '#ff8f8f']
const rand = (n: number) => {
  const x = Math.sin(n * 78.233 + 12.9898) * 43758.5453
  return x - Math.floor(x)
}

function BlockWord({ word }: { word: string }) {
  let k = 0
  return (
    <div className="am-word" aria-hidden="true">
      {[...word].map((ch, li) => (
        <div className="am-letter" key={li} data-letter={li}>
          {glyphs[ch].flatMap((row, y) =>
            [...row].map((c, x) => {
              if (c !== '#') return null
              const n = k++
              return <i key={`${x}-${y}`} className="am-block" style={{ gridColumn: x + 1, gridRow: y + 1, '--tone': tones[(li + Math.floor(rand(n) * 2)) % tones.length] } as React.CSSProperties} />
            }),
          )}
        </div>
      ))}
    </div>
  )
}

export default function Amsen() {
  const ready = useReady()
  const [calm, setCalm] = useState(false)
  const stage = useRef<HTMLDivElement>(null)

  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (reduced || !ready) return
      // Entrance: each letter's blocks fly in from all sides, one letter after another
      const intro = gsap.timeline({ delay: 0.2 })
      document.querySelectorAll<HTMLElement>('.am-letter').forEach((letter, li) => {
        const blocks = letter.querySelectorAll<HTMLElement>('.am-block')
        intro.from(
          blocks,
          {
            x: () => (rand(li * 40 + Math.random()) - 0.5) * innerWidth * 1.4,
            y: () => (rand(li * 70 + Math.random()) - 0.7) * innerHeight * 1.4,
            rotate: () => (Math.random() - 0.5) * 540,
            scale: 0.2,
            opacity: 0,
            duration: 1.1,
            stagger: { each: 0.018, from: 'random' },
            ease: 'back.out(1.4)',
          },
          li * 0.38,
        )
      })
      intro.from('.am-sub > *', { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, '-=.4')

      // Scrolling on: the blocks tumble away like a tower knocked over
      gsap.to('.am-block', {
        y: () => innerHeight * (0.6 + Math.random()),
        x: () => (Math.random() - 0.5) * 300,
        rotate: () => (Math.random() - 0.5) * 360,
        ease: 'power2.in',
        stagger: { each: 0.003, from: 'random' },
        scrollTrigger: { trigger: '.am-entrance', start: 'top top', end: 'bottom top', scrub: 0.8 },
      })

      // The lesson: "ability" is built from blocks too
      gsap.from('.am-lesson .wi', { yPercent: 110, stagger: 0.05, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.am-lesson', start: 'top 70%', once: true } })
      gsap.from('.am-underline i', { y: -200, opacity: 0, rotate: () => (Math.random() - 0.5) * 120, stagger: 0.05, duration: 0.9, ease: 'bounce.out', scrollTrigger: { trigger: '.am-lesson', start: 'top 60%', once: true } })

      // Visits stack like blocks
      gsap.from('.am-visit', { y: -300, rotate: () => (Math.random() - 0.5) * 30, opacity: 0, stagger: 0.25, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.am-visits', start: 'top 70%', once: true } })
      gsap.from('.am-tile', { y: 120, rotate: () => (Math.random() - 0.5) * 16, opacity: 0, stagger: 0.08, duration: 1.1, ease: 'back.out(1.3)', scrollTrigger: { trigger: '.am-tiles', start: 'top 80%', once: true } })
    },
    [ready],
  )

  // Blocks lean away from the pointer (or finger) and settle back
  useEffect(() => {
    const el = stage.current
    if (!el || prefersReduced() || calm) return
    const blocks = Array.from(el.querySelectorAll<HTMLElement>('.am-block'))
    const move = (e: PointerEvent) => {
      for (const b of blocks) {
        const r = b.getBoundingClientRect()
        const dx = r.left + r.width / 2 - e.clientX
        const dy = r.top + r.height / 2 - e.clientY
        const d = Math.hypot(dx, dy)
        const reach = isTouch() ? 90 : 130
        if (d < reach) {
          const f = (1 - d / reach) * 26
          gsap.to(b, { '--px': `${(dx / d) * f}px`, '--py': `${(dy / d) * f}px`, duration: 0.3, overwrite: 'auto' })
        } else if (b.style.getPropertyValue('--px')) {
          gsap.to(b, { '--px': '0px', '--py': '0px', duration: 0.9, ease: 'elastic.out(1,.35)', overwrite: 'auto' })
        }
      }
    }
    el.addEventListener('pointermove', move)
    return () => el.removeEventListener('pointermove', move)
  }, [calm])

  useEffect(() => {
    document.documentElement.classList.toggle('is-calm', calm)
    // Calm: every animation on the page rests at its finished state, the blocks stay standing
    ScrollTrigger.getAll().forEach((s) => {
      if (!s.animation) return
      if (calm) {
        s.disable(false)
        s.animation.progress((s.trigger as Element | undefined)?.classList.contains('am-entrance') ? 0 : 1)
      } else s.enable()
    })
    return () => document.documentElement.classList.remove('is-calm')
  }, [calm])

  return (
    <main id="main" tabIndex={-1} ref={ref} className={`project amsen ${calm ? 'is-calm' : ''}`}>
      <section className="am-entrance" aria-labelledby="am-h1" ref={stage}>
        <h1 id="am-h1" className="visually-hidden">AMSEN Special Needs Visits</h1>
        <BlockWord word="AMSEN" />
        <div className="am-sub wrap">
          <span className="glass chip">{p.id} · Special Needs Visits</span>
          <p className="am-center">Al Muntazir Special Needs Center</p>
          <div className="segmented glass" role="group" aria-label="Motion on this page">
            <button type="button" className={!calm ? 'is-on' : ''} aria-pressed={!calm} onClick={() => setCalm(false)}>Playful</button>
            <button type="button" className={calm ? 'is-on' : ''} aria-pressed={calm} onClick={() => setCalm(true)}>Calm</button>
          </div>
        </div>
      </section>

      <section className="am-lesson wrap" aria-labelledby="am-lesson" data-header="light">
        <p className="mono">The central lesson</p>
        <h2 id="am-lesson"><Split text="Autism is a special" /> <span className="am-ability"><Split text="ability," /><span className="am-underline" aria-hidden="true">{tones.map((t, i) => <i key={i} style={{ background: t }} />)}</span></span><br /><em><Split text="not a disability." /></em></h2>
        <LitPara text={p.intro} />
      </section>

      <section className="am-visits wrap" aria-labelledby="am-visits-h" data-header="light">
        <div className="am-visits-copy">
          <h2 id="am-visits-h">An ongoing <em>relationship.</em></h2>
          <p>{p.body[0]}</p>
          <p>{p.body[1]}</p>
        </div>
        <div className="am-stack" aria-label="Three events in the 2023 term">
          {['Event three', 'Event two', 'Event one'].map((t, i) => (
            <div key={t} className="am-visit" style={{ '--tone': tones[i + 1] } as React.CSSProperties}>
              <span className="mono">2023 term</span>
              <b>{t}</b>
            </div>
          ))}
        </div>
      </section>

      <section className="am-tiles wrap" aria-label="Moments from the visits" data-header="light">
        {p.photos.slice(0, 6).map((src, i) => (
          <figure key={src} className={`am-tile am-tile--${i}`} style={{ '--tone': tones[i % tones.length] } as React.CSSProperties}>
            <img src={src} alt={`Legions volunteers with students at Al Muntazir, photograph ${i + 1}`} loading="lazy" />
          </figure>
        ))}
        <p className="am-tiles-note">{p.body[2]}</p>
      </section>

      <Stats p={p} />
      <Gallery p={p} photos={p.photos.slice(5).concat(p.photos.slice(0, 2))} />
      <Next p={p} />
    </main>
  )
}
