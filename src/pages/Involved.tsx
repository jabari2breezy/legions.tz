import { useState } from 'react'
import type { FormEvent } from 'react'
import Hero3D from '../components/Hero3D'
import { Arrow, Split, useReady } from '../components/primitives'
import { gsap, scrollToEl, useMotion } from '../lib/motion'

export default function Involved() {
  const ready = useReady()
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [copied, setCopied] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    const data = Object.fromEntries(new FormData(form))
    try {
      const response = await fetch('/api/volunteer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!response.ok) throw new Error()
      setState('sent')
      form.reset()
    } catch {
      setState('error')
    }
  }

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText('+255688972009')
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      /* clipboard blocked: the number stays visible to copy by hand */
    }
  }

  const ref = useMotion<HTMLElement>(
    ({ reduced }) => {
      if (reduced) return
      if (ready)
        gsap
          .timeline({ delay: 0.1 })
          .from('.gi-hero h1 .wi', { yPercent: 110, stagger: 0.07, duration: 1.3, ease: 'expo.out' })
          .from('.gi-hero .lede, .gi-hero .mono', { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, '-=.9')
      gsap.from('.gi-panel', { y: 80, opacity: 0, stagger: 0.12, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.gi-panels', start: 'top 80%', once: true } })
      gsap.from('.field', { '--rule': 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.gi-form', start: 'top 80%', once: true } })
    },
    [ready],
  )

  return (
    <main id="main" tabIndex={-1} ref={ref} className="involved">
      <section className="gi-hero" aria-labelledby="gi-title">
        <Hero3D pose="join" />
        <div className="wrap gi-hero-copy">
          <p className="mono">Get involved</p>
          <h1 id="gi-title"><Split text="Find your place" /><br /><em><Split text="at Legions." /></em></h1>
          <p className="lede">Whether you have an afternoon or a standing weekly commitment, there’s a place for you here. Every project depends on people willing to give their time, and every skill has a use, from physical labor to photography to fundraising to simply spreading the word. You don’t need experience. You need to show up.</p>
          <div className="gi-actions">
            <a href="#volunteer" className="glass gi-action" onClick={(e) => { e.preventDefault(); scrollToEl('#volunteer') }}>Volunteer with us</a>
            <a href="#donate" className="glass gi-action" onClick={(e) => { e.preventDefault(); scrollToEl('#donate') }}>Donate</a>
            <a href="/work" className="glass gi-action">Join a project</a>
          </div>
        </div>
      </section>

      <section className="gi-panels wrap" data-header="light" aria-label="Ways to help">
        <article className="gi-panel gi-volunteer" id="volunteer">
          <p className="mono">Volunteer</p>
          <h2>Give your time.</h2>
          <p>Tell us a little about yourself and why you’d like to get involved. A real person reads every submission, and we’ll follow up to help you find the project that fits your time and your skills.</p>
          <form className="gi-form" onSubmit={submit}>
            <label className="field">
              <span>Full name</span>
              <input name="name" autoComplete="name" required disabled={state === 'sending'} />
            </label>
            <label className="field">
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required disabled={state === 'sending'} />
            </label>
            <label className="field">
              <span>Why you’d like to volunteer</span>
              <textarea name="reason" rows={4} required disabled={state === 'sending'} />
            </label>
            <button type="submit" className={`submit is-${state}`} disabled={state === 'sending'}>
              <span>{state === 'sending' ? 'Sending…' : state === 'sent' ? 'Submitted — thank you' : 'Submit'}</span>
              <Arrow />
            </button>
            <p className={`form-note is-${state}`} aria-live="polite">
              {state === 'sent'
                ? 'Your application has been emailed to Legions and added to the volunteer sheet.'
                : state === 'error'
                  ? 'We could not submit your application. Please try again in a moment.'
                  : 'Your details go directly to Legions—no WhatsApp required.'}
            </p>
          </form>
        </article>

        <article className="gi-panel gi-donate" id="donate">
          <p className="mono">Donate</p>
          <h2>Put it straight<br />to work.</h2>
          <p>Every shilling you give goes directly to the work: food packages, construction materials, paint, and supplies. Nothing is held back for administration, and every project publishes what it raised and how it was spent.</p>
          <div className="donate-card">
            <span className="mono">Airtel Money</span>
            <strong>+255 688 972 009</strong>
            <span>Imran Osman</span>
            <button type="button" className="copy-btn" onClick={copyNumber}>{copied ? 'Number copied' : 'Copy number'}</button>
          </div>
        </article>
      </section>
    </main>
  )
}
