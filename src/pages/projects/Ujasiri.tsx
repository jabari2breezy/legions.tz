import { useEffect, useRef, useState } from 'react'
import { Split, useReady } from '../../components/primitives'
import { bySlug } from '../../data'
import { gsap, prefersReduced, useMotion } from '../../lib/motion'
import { Gallery, LitPara, Next, Stats } from './Shared'

const p = bySlug('ujasiri-house-renovation')
const rainbow = ['#ff6b6b', '#f0a35e', '#f0ca62', '#7be1a7', '#62f0d3', '#72adff']

/** Drag (or use arrow keys) to compare the same space before and after. */
function Compare({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)
  const swept = useRef(false)
  useEffect(() => {
    const el = box.current
    if (!el || prefersReduced()) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || swept.current) return
      swept.current = true
      const s = { v: 50 }
      gsap.timeline().to(s, { v: 88, duration: 0.9, ease: 'power3.inOut', onUpdate: () => setPos(s.v) }).to(s, { v: 14, duration: 1.2, ease: 'power3.inOut', onUpdate: () => setPos(s.v) }).to(s, { v: 50, duration: 0.9, ease: 'power3.inOut', onUpdate: () => setPos(s.v) })
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const drag = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    setPos(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)))
  }
  return (
    <figure className="cmp" ref={box} style={{ '--pos': `${pos}%` } as React.CSSProperties}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); drag(e) }}
      onPointerMove={(e) => e.buttons && drag(e)}>
      <img src={after} alt={`${label} after the renovation, with murals`} draggable={false} />
      <div className="cmp-before"><img src={before} alt={`${label} before the renovation`} draggable={false} /></div>
      <span className="chip glass cmp-tag cmp-tag--b">Before</span>
      <span className="chip glass cmp-tag cmp-tag--a">After</span>
      <span className="cmp-handle glass" aria-hidden="true"><i /><i /></span>
      <input className="cmp-range" type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(+e.target.value)} aria-label={`${label}: drag to compare before and after`} />
      <figcaption className="visually-hidden">{label}</figcaption>
    </figure>
  )
}

export default function Ujasiri() {
  const ready = useReady()
  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (reduced) return
      if (ready)
        gsap.timeline({ delay: 0.15 })
          .from('.uj-title .c', { yPercent: 110, stagger: 0.025, duration: 1.2, ease: 'expo.out' })
          .from('.uj-hero .chip, .uj-hint', { y: 20, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' }, '-=.8')
      // Hero: the grey stairwell wipes into the painted one
      gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.uj-track', start: 'top top', end: 'bottom bottom', scrub: 0.7 } })
        .to('.uj-hint', { opacity: 0, duration: 0.1 }, 0)
        .fromTo('.uj-after', { clipPath: 'inset(0 100% 0 0 round 0px)' }, { clipPath: 'inset(0 0% 0 0 round 0px)', duration: 0.7 }, 0.1)
        .to('.uj-wipe', { left: '100%', duration: 0.7 }, 0.1)
        .to('.uj-word--grey', { opacity: 0, y: -30, duration: 0.2 }, 0.3)
        .from('.uj-word--warm .c', { yPercent: 110, stagger: 0.02, duration: 0.2 }, 0.45)

      // RAISED: each letter climbs
      gsap.from('.w-raised .c', { y: 80, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'back.out(2)', scrollTrigger: { trigger: '.w-raised', start: 'top 80%', once: true } })
      // HAND: a handprint stamps down, a paint stroke rolls behind the word
      gsap.timeline({ scrollTrigger: { trigger: '.w-hand', start: 'top 80%', once: true } })
        .fromTo('.w-hand-stroke', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.inOut' })
        .from('.w-hand-print', { scale: 2.2, opacity: 0, rotate: -30, duration: 0.5, ease: 'back.out(2.4)' }, '-=.3')
      // COLOUR: letters arrive one paint at a time
      gsap.from('.w-colour .c', { scale: 0, rotate: -40, stagger: 0.08, duration: 0.7, ease: 'back.out(2.5)', scrollTrigger: { trigger: '.w-colour', start: 'top 80%', once: true } })

      gsap.from('.uj-step', { y: 60, opacity: 0, stagger: 0.12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.uj-steps', start: 'top 80%', once: true } })
      gsap.utils.toArray<HTMLElement>('.uj-kid img').forEach((im) => gsap.fromTo(im, { yPercent: -10, scale: 1.15 }, { yPercent: 10, scale: 1.05, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="project ujasiri">
      <section className="uj-track" aria-labelledby="uj-h1">
        <div className="uj-hero">
          <img className="uj-before" src="/photos/ujasiri/stairs-before.jpg" alt="" />
          <img className="uj-after" src="/photos/ujasiri/stairs-after.jpg" alt="The Ujasiri House stairwell after the renovation, painted with murals" />
          <span className="uj-wipe" aria-hidden="true" />
          <div className="uj-hero-copy wrap">
            <span className="glass chip">{p.id} · {p.kicker}</span>
            <h1 id="uj-h1" className="uj-title"><Split text="Ujasiri House" chars /><br /><em><Split text="Renovation" chars /></em></h1>
            <p className="uj-words" aria-hidden="true">
              <span className="uj-word uj-word--grey">Less like a hospital.</span>
              <span className="uj-word uj-word--warm"><Split text="More like a home." chars /></span>
            </p>
          </div>
          <p className="uj-hint mono">Scroll to paint</p>
        </div>
      </section>

      <section className="uj-intro wrap" data-header="light">
        <LitPara text={p.body[0]} />
      </section>

      <section className="uj-words-sec wrap" data-header="light" aria-label="How it was done">
        <p className="uj-big">
          As a self-funded group, our members{' '}
          <span className="w-raised" aria-label="raised"><Split text="RAISED" chars /><svg viewBox="0 0 20 30" aria-hidden="true"><path d="M10 28V4M3 11l7-7 7 7" /></svg></span>{' '}
          the money themselves, enough to cover materials, paint, and supplies.
        </p>
        <p className="uj-big">
          In December 2023 the project was completed, with members doing the physical labor themselves, painting the interior and exterior walls by{' '}
          <span className="w-hand"><span className="w-hand-stroke" aria-hidden="true" /><span className="w-hand-text">HAND</span>
            <svg className="w-hand-print" viewBox="0 0 64 64" aria-hidden="true"><path d="M22 58c-8-4-12-12-12-20V24a4 4 0 0 1 8 0v10V12a4 4 0 0 1 8 0v20V8a4 4 0 0 1 8 0v24V12a4 4 0 0 1 8 0v26l4-6a4 4 0 0 1 7 4l-9 15c-3 5-8 8-14 8z" /></svg>
          </span>.
        </p>
        <p className="uj-big">
          The centrepiece was a series of vibrant murals, softening the cold, clinical feel of medical spaces and replacing it with{' '}
          <span className="w-colour" aria-label="colour">
            {[...'COLOUR'].map((c, i) => <span className="c" key={i} style={{ color: rainbow[i], animationDelay: `${i * -0.25}s` }} aria-hidden="true">{c}</span>)}
          </span>{' '}
          and imagery that feels warm and alive.
        </p>
      </section>

      <section className="uj-compare wrap" aria-labelledby="uj-cmp-h" data-header="light">
        <h2 id="uj-cmp-h">Same walls. <em>Different place.</em></h2>
        <p className="uj-compare-note">Drag across each photograph.</p>
        <div className="uj-compare-grid">
          <Compare before="/photos/ujasiri/stairs-before.jpg" after="/photos/ujasiri/stairs-after.jpg" label="The stairwell" />
          <Compare before="/photos/ujasiri/corridor-before.jpg" after="/photos/ujasiri/corridor-after.jpg" label="The upstairs corridor" />
        </div>
      </section>

      <section className="uj-kids wrap" aria-labelledby="uj-kids-h">
        <div className="uj-kids-copy">
          <p className="mono">Why it matters</p>
          <h2 id="uj-kids-h">For children already carrying <em>the weight of treatment.</em></h2>
          <p>A space like this can make a real difference in how safe and cared for they feel. Ujasiri House gives children in chemotherapy and long-term care somewhere to stay with their families, close to Muhimbili National Hospital: free housing, meals, and space to play.</p>
        </div>
        <figure className="uj-kid uj-kid--a"><img src="/photos/ujasiri/01.jpg" alt="A Legions volunteer with a child at Ujasiri House" loading="lazy" /></figure>
        <figure className="uj-kid uj-kid--b"><img src="/photos/ujasiri/06.jpg" alt="A volunteer and a child sharing a moment during the renovation" loading="lazy" /></figure>
        <figure className="uj-kid uj-kid--c"><img src="/photos/ujasiri/11.jpg" alt="A mural being painted on a hostel wall" loading="lazy" /></figure>
      </section>

      <section className="uj-steps-sec wrap" aria-labelledby="uj-steps-h">
        <h2 id="uj-steps-h">Not a <em>one-day event.</em></h2>
        <ol className="uj-steps">
          {[
            ['Plan', 'Scope the work with Tumaini La Maisha.'],
            ['Fundraise', 'Members raise the money for materials, paint and supplies.'],
            ['Coordinate', 'Fit the work around the families already living there.'],
            ['Paint', 'Walls and murals, by hand, until the job is done. December 2023.'],
          ].map(([t, d], i) => (
            <li className="uj-step glass" key={t}><span className="mono">0{i + 1}</span><b>{t}</b><p>{d}</p></li>
          ))}
        </ol>
        <p className="uj-steps-note">{p.body[2]}</p>
      </section>

      <Stats p={p} />
      <Gallery p={p} title="On site" />
      <Next p={p} />
    </main>
  )
}
