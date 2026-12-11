import { partners } from '../data'
import { gsap, useMotion } from '../lib/motion'
import { Mark } from './primitives'

/** The organizations Legions works alongside, drifting past as glass pills. */
export default function Partners() {
  const ref = useMotion<HTMLElement>(({ reduced }) => {
    if (reduced) return
    gsap.to('.partners-row', { xPercent: -50, repeat: -1, duration: 30, ease: 'none' })
  })
  const row = [...partners, ...partners]
  return (
    <section className="partners" ref={ref} aria-labelledby="partners-title">
      <h2 id="partners-title" className="mono wrap">Who we work alongside</h2>
      <ul className="visually-hidden">{partners.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className="partners-track" aria-hidden="true">
        <div className="partners-row">
          {row.map((p, i) => (
            <span className="glass partner" key={i}><Mark />{p}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
