import { useState } from 'react'
import { Split, useReady } from '../../components/primitives'
import { bySlug } from '../../data'
import { gsap, useMotion } from '../../lib/motion'
import { Gallery, LitPara, Next } from './Shared'

const p = bySlug('the-ramadhan-project')
const rand = (n: number) => {
  const x = Math.sin(n * 91.3 + 7.1) * 43758.5453
  return x - Math.floor(x)
}
const stars = Array.from({ length: 70 }, (_, i) => ({ x: rand(i) * 100, y: rand(i + 99) * 70, s: 1 + rand(i + 7) * 2.2, d: rand(i + 3) * 4 }))

const scenes = ['Raise', 'Deliver', 'Gather', 'Outlast']

export default function Ramadhan() {
  const ready = useReady()
  const [scene, setScene] = useState(0)
  const [tsh, setTsh] = useState(0)
  const [boxes, setBoxes] = useState(0)
  const [night, setNight] = useState(1)

  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (reduced) {
        setTsh(11.7)
        setBoxes(150)
        return
      }
      if (ready)
        gsap.timeline({ delay: 0.15 })
          .from('.rm-title .c', { yPercent: 110, stagger: 0.025, duration: 1.2, ease: 'expo.out' })
          .from('.rm-lantern', { y: -200, rotate: 12, duration: 1.6, ease: 'elastic.out(1,.5)' }, 0)
          .from('.rm-hero .chip, .rm-hero .rm-lede', { y: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' }, '-=1')
      gsap.to('.rm-lantern', { rotate: 4, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      gsap.to('.rm-hero-sky', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.rm-hero', start: 'top top', end: 'bottom top', scrub: true } })

      const money = { v: 0 }
      const pack = { v: 0 }
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '.rm-track',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.7,
            onUpdate: (s) => {
              setScene(Math.min(3, Math.floor(s.progress * 4)))
              setNight(1 + Math.round(s.progress * 29))
            },
          },
        })
        // the moon waxes to full across the month, then wanes again
        .fromTo('.rm-shadow', { attr: { cx: 128 } }, { attr: { cx: 300 }, duration: 0.5 }, 0)
        .fromTo('.rm-shadow', { attr: { cx: -100 } }, { attr: { cx: 72 }, duration: 0.5, immediateRender: false }, 0.5)
        // Raise
        .to(money, { v: 11.7, duration: 0.17, onUpdate: () => setTsh(money.v) }, 0.02)
        .fromTo('.rm-bar i', { scaleX: 0 }, { scaleX: 1, duration: 0.17 }, 0.02)
        .to('.rm-bar', { '--over': 1, duration: 0.05 }, 0.19)
        // Deliver
        .to(pack, { v: 150, duration: 0.18, onUpdate: () => setBoxes(Math.round(pack.v)) }, 0.27)
        // Gather
        .from('.rm-plate', { y: 80, opacity: 0, rotate: (i) => (i - 2) * 8, stagger: 0.02, duration: 0.08 }, 0.52)
        // Outlast
        .from('.rm-drop', { y: -120, opacity: 0, duration: 0.06, ease: 'power2.in' }, 0.78)
        .from('.rm-ripple', { scale: 0, opacity: 1, stagger: 0.03, duration: 0.12 }, 0.83)
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="project ramadhan">
      <section className="rm-hero" aria-labelledby="rm-h1">
        <div className="rm-hero-sky" aria-hidden="true">
          {stars.map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />)}
        </div>
        <img className="rm-lantern" src="/photos/ramadhan/lantern.jpg" alt="A glowing Ramadhan lantern carrying the Legions mark" />
        <div className="rm-hero-copy wrap">
          <span className="glass chip">{p.id} · {p.kicker}</span>
          <h1 id="rm-h1" className="rm-title"><Split text="The Ramadhan" chars /><br /><em><Split text="Project" chars /></em></h1>
          <p className="rm-lede">{p.intro}</p>
        </div>
      </section>

      <section className="rm-track" aria-label="One month, four parts">
        <div className="rm-stage">
          <div className="rm-sky" aria-hidden="true">
            {stars.slice(0, 40).map((s, i) => <i key={i} style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` }} />)}
          </div>
          <div className="rm-moon-wrap" aria-hidden="true">
            <svg className="rm-moon" viewBox="0 0 200 200">
              <defs>
                <radialGradient id="moonlit" cx="40%" cy="35%"><stop offset="0" stopColor="#fff8e1" /><stop offset="1" stopColor="#f0ca62" /></radialGradient>
                <mask id="phase"><rect width="200" height="200" fill="#fff" /><circle className="rm-shadow" cx="128" cy="100" r="82" fill="#000" /></mask>
              </defs>
              <circle cx="100" cy="100" r="80" fill="#0b2457" />
              <circle cx="100" cy="100" r="80" fill="url(#moonlit)" mask="url(#phase)" />
            </svg>
            <p className="rm-days mono">Night <b>{night}</b> of 30</p>
          </div>

          <nav className="rm-tabs segmented glass" aria-label="Parts of the project">
            {scenes.map((s, i) => <span key={s} className={scene === i ? 'is-on' : ''}>{s}</span>)}
          </nav>

          <div className="rm-scenes">
            <article className={`rm-scene glass ${scene === 0 ? 'is-on' : ''}`} aria-hidden={scene !== 0}>
              <p className="mono">Raise · 2026</p>
              <h2>TSh <b className="rm-num">{tsh.toFixed(1)}M</b></h2>
              <div className="rm-bar" aria-hidden="true"><i /><span>Goal surpassed</span></div>
              <p>We set out to raise 11.7 million shillings. We surpassed that goal, and every shilling went back into the community.</p>
            </article>
            <article className={`rm-scene glass ${scene === 1 ? 'is-on' : ''}`} aria-hidden={scene !== 1}>
              <p className="mono">Deliver</p>
              <h2><b className="rm-num">{boxes}</b> family packages</h2>
              <div className="rm-boxes" aria-hidden="true">
                {Array.from({ length: 150 }, (_, i) => <i key={i} className={i < boxes ? 'is-on' : ''} />)}
              </div>
              <p>Each large enough to feed a household of at least five, bought directly with donations and distributed at local orphanages. The extra funds reached more families than planned.</p>
            </article>
            <article className={`rm-scene glass ${scene === 2 ? 'is-on' : ''}`} aria-hidden={scene !== 2}>
              <p className="mono">Gather</p>
              <h2>One grand <em>Iftar.</em></h2>
              <div className="rm-table" aria-hidden="true">
                {[9, 10, 11, 12, 6].map((n, i) => <figure className="rm-plate" key={n} style={{ '--i': i } as React.CSSProperties}><img src={p.photos[n]} alt="" /></figure>)}
              </div>
              <p>{p.body[2]}</p>
            </article>
            <article className={`rm-scene glass ${scene === 3 ? 'is-on' : ''}`} aria-hidden={scene !== 3}>
              <p className="mono">Outlast · 2024</p>
              <h2>A well, <em>built to last.</em></h2>
              <div className="rm-water" aria-hidden="true">
                <img src={p.photos[0]} alt="" />
                <span className="rm-drop" />
                {[0, 1, 2].map((i) => <span key={i} className="rm-ripple" />)}
              </div>
              <p>With the Ar-Rahmaan Foundation, a hand pump well for a community that needed clean water, donated in cherished memory of the Marhumeen of the Khaki family.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="rm-story wrap" data-header="light">
        <LitPara text={p.body[0]} />
        <div className="rm-fed glass glass--light">
          <strong>1,200+</strong>
          <span>fasting individuals fed through our Ramadhan food drives, with 100% of funds going directly to food procurement.</span>
        </div>
      </section>
      <Gallery p={p} />
      <Next p={p} />
    </main>
  )
}
