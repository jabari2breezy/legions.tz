'use client'

import { useEffect, useRef } from 'react'

/** Legions' story, told one sentence at a time. Words light up as you scroll. */
const lines = [
  'Legions is people who give their time because their city asked for it.',
  'Whether or not anyone thinks they are old enough yet.',
  'For five years, we have worked to ease the strain of poverty in Dar es Salaam.',
  'Through nutrition, education and sanitation.',
  'Feeding families, restoring coastlines, planting trees, and building what a neighborhood can keep.',
  'We are not waiting for permission to be useful.',
]
const accent = ['city', 'old', 'enough', 'poverty', 'nutrition,', 'education', 'sanitation.', 'keep.', 'useful.']

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let revert: (() => void) | undefined
    let dead = false
    ;(async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (dead) return
      gsap.registerPlugin(ScrollTrigger)
      el.classList.add('is-live')
      const ctx = gsap.context(() => {
        const items = gsap.utils.toArray<HTMLElement>('.story-line', el)
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + items.length * window.innerHeight * 0.9, pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1 },
        })
        items.forEach((line, i) => {
          const words = line.querySelectorAll('.w')
          tl.set(line, { autoAlpha: 1 })
          tl.fromTo(words, { opacity: 0.08, y: 18 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.6, ease: 'power2.out' })
          tl.to({}, { duration: 0.8 }) // hold the finished sentence
          if (i < items.length - 1) tl.to(line, { autoAlpha: 0, y: -30, duration: 0.5, ease: 'power2.in' })
        })
        gsap.to(el.querySelector('.story-progress'), { scaleX: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: () => '+=' + items.length * window.innerHeight * 0.9, scrub: true } })
      }, el)
      // The pin adds scroll height above later sections, so re-measure everything below it
      // (otherwise the impact numbers count up off-screen before you reach them).
      ScrollTrigger.sort()
      ScrollTrigger.refresh()
      revert = () => { ctx.revert(); el.classList.remove('is-live') }
    })()
    return () => { dead = true; revert?.() }
  }, [])

  return (
    // The wrapper belongs to React; the scroll pin wraps the section inside it, so leaving the page never breaks.
    <div>
    <section ref={root} className="story wine" aria-label="What Legions is">
      {lines.map((l) => (
        <p key={l} className="story-line">
          {l.split(' ').map((w, i) => (
            <span key={i} className={`w${accent.includes(w.toLowerCase()) ? ' a' : ''}`}>{w} </span>
          ))}
        </p>
      ))}
      <div className="story-progress" aria-hidden="true" />
    </section>
    </div>
  )
}
