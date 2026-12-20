'use client'

import { useEffect, useRef, useState } from 'react'

type Props = { onHome: boolean; giveHref: string }

/** Full-screen menu for phones and narrow windows: a wine panel that opens from the button. */
export default function NavMenu({ onHome, giveHref }: Props) {
  const [open, setOpen] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const links = [
    { href: '/about', label: 'Who we are' },
    { href: '/projects', label: 'Projects' },
    { href: '/ramadhan-project', label: 'Ramadhan Project' },
    { href: onHome ? '#involved' : '/#involved', label: 'Get involved' },
    { href: '/get-involved/volunteer', label: 'Volunteer' },
  ]

  useEffect(() => {
    const el = panel.current
    if (!el) return
    document.documentElement.classList.toggle('menu-open', open)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let kill = () => {}
    import('gsap').then(({ gsap }) => {
      const b = button.current?.getBoundingClientRect()
      const cx = b ? b.left + b.width / 2 : window.innerWidth - 40
      const cy = b ? b.top + b.height / 2 : 40
      const items = el.querySelectorAll('[data-m]')
      if (reduce) { gsap.set(el, { autoAlpha: open ? 1 : 0, clipPath: 'none' }); return }
      if (open) {
        const tl = gsap.timeline()
        tl.set(el, { autoAlpha: 1 })
          .fromTo(el, { clipPath: `circle(0px at ${cx}px ${cy}px)` }, { clipPath: `circle(150% at ${cx}px ${cy}px)`, duration: 0.8, ease: 'expo.inOut' })
          .fromTo(items, { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 0.35)
          .fromTo(el.querySelectorAll('[data-m-fade]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05 }, 0.6)
        kill = () => tl.kill()
      } else if (gsap.getProperty(el, 'autoAlpha') !== 0) {
        const tl = gsap.timeline()
        tl.to(items, { yPercent: -110, duration: 0.35, ease: 'power3.in', stagger: 0.03 })
          .to(el, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: 0.6, ease: 'expo.inOut' }, 0.15)
          .set(el, { autoAlpha: 0 })
        kill = () => tl.kill()
      }
    })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    if (open) { window.addEventListener('keydown', onKey); el.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }) }
    return () => { kill(); window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <>
      <button ref={button} type="button" className={`menu-btn${open ? ' is-open' : ''}`} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen((o) => !o)}>
        <span className="menu-btn-label">{open ? 'Close' : 'Menu'}</span>
        <span className="menu-btn-icon" aria-hidden="true"><i /><i /></span>
      </button>
      <div ref={panel} id="site-menu" className="menu-panel wine" role="dialog" aria-modal="true" aria-label="Menu" hidden={false} style={{ visibility: 'hidden' }}>
        <img className="menu-mark" src="/images/mark-cream.png" alt="" aria-hidden="true" />
        <nav className="menu-links">
          {links.map((l, i) => (
            <div key={l.href} className="menu-row">
              <a data-m href={l.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                <sup>0{i + 1}</sup>{l.label}
              </a>
            </div>
          ))}
        </nav>
        <div className="menu-foot">
          <a data-m-fade className="menu-give" href={giveHref} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Donate</a>
          <a data-m-fade href="https://instagram.com/legions.tz" tabIndex={open ? 0 : -1}>@legions.tz</a>
          <span data-m-fade>Dar es Salaam, Tanzania</span>
        </div>
      </div>
    </>
  )
}
