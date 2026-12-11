import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, isTouch, lockScroll, prefersReduced, scrollToEl, ScrollTrigger, useMotion } from '../lib/motion'
import { useRouter } from '../router'
import { projects, projectUrl } from '../data'
import { Arrow, Mark, Split, useDarTime } from './primitives'

const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Who we are' },
  { href: '/work', label: 'Proof of work' },
  { href: '/get-involved', label: 'Get involved' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [light, setLight] = useState(false)
  const { path } = useRouter()
  const time = useDarTime()
  const menu = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)

  useEffect(() => setOpen(false), [path])

  useEffect(() => {
    let last = 0
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => {
        const y = s.scroll()
        if (Math.abs(y - last) < 6) return
        setHidden(y > last && y > 160)
        last = y
      },
    })
    // switch to ink over paper sections
    let triggers: ScrollTrigger[] = []
    const id = requestAnimationFrame(() => {
      const zones = new Set<Element>()
      const update = () => setLight(zones.size > 0)
      triggers = Array.from(document.querySelectorAll('[data-header="light"]')).map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 38px',
          end: 'bottom 38px',
          onToggle: (s) => {
            if (s.isActive) zones.add(el)
            else zones.delete(el)
            update()
          },
        }),
      )
    })
    return () => {
      cancelAnimationFrame(id)
      st.kill()
      triggers.forEach((t) => t.kill())
      setLight(false)
    }
  }, [path])

  useLayoutEffect(() => {
    const el = menu.current
    if (!el) return
    const ctx = gsap.context(() => {
      tl.current = gsap
        .timeline({ paused: true })
        .set(el, { visibility: 'visible' })
        .fromTo(el, { clipPath: 'circle(0% at calc(100% - 64px) 40px)' }, { clipPath: 'circle(150% at calc(100% - 64px) 40px)', duration: 0.9, ease: 'power4.inOut' })
        .from('.menu-link .wi', { yPercent: 110, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, '-=.45')
        .from('.menu-meta > *, .menu-thumbs figure', { y: 24, opacity: 0, duration: 0.6, stagger: 0.04, ease: 'expo.out' }, '-=.6')
    }, el)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!tl.current) return
    if (prefersReduced()) {
      gsap.set(menu.current, { visibility: open ? 'visible' : 'hidden', clipPath: 'none' })
    } else if (open) tl.current.timeScale(1).play()
    else tl.current.timeScale(1.6).reverse()
    lockScroll(open)
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <header className={`site-header ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''} ${light && !open ? 'is-light' : ''}`}>
        <div className="capsule glass">
          <a className="brand" href="/" aria-label="Legions home">
            <Mark />
            <span>LEGIONS</span>
          </a>
          <nav className="capsule-nav" aria-label="Primary">
            {nav.slice(1).map((n) => (
              <a key={n.href} href={n.href} className={path === n.href || (n.href === '/work' && path.startsWith('/projects')) ? 'is-current' : ''}>{n.label}</a>
            ))}
          </nav>
          <span className="header-time" aria-label={`Dar es Salaam time ${time}`}>{time}</span>
          <button type="button" className="menu-btn" aria-controls="site-menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
            <span className="menu-btn-icon" aria-hidden="true"><i /><i /></span>
          </button>
        </div>
      </header>
      <TabBar path={path} compact={hidden && !open} />
      <div className="menu" id="site-menu" ref={menu} aria-hidden={!open} {...(!open ? { inert: true } : {})}>
        <nav className="menu-links" aria-label="Main navigation">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} className={`menu-link ${path === n.href ? 'is-current' : ''}`} aria-current={path === n.href ? 'page' : undefined}>
              <small>0{i + 1}</small>
              <Split text={n.label} />
            </a>
          ))}
        </nav>
        <div className="menu-thumbs" aria-hidden="true">
          {projects.slice(0, 3).map((p) => (
            <figure key={p.slug}><img src={p.hero} alt="" loading="lazy" /></figure>
          ))}
        </div>
        <div className="menu-meta">
          <a href="https://instagram.com/legions.tz" target="_blank" rel="noreferrer">Instagram <Arrow dir="up-right" /></a>
          <span>Airtel Money · +255 688 972 009</span>
          <span>For the youth who inspire.</span>
        </div>
        <Mark className="menu-mark" />
      </div>
    </>
  )
}

const tabIcons: Record<string, string> = {
  '/': 'M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z',
  '/about': 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7 0a2.5 2.5 0 1 0 0-5M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15 14c2.6 0 4.6 1.6 5.2 4.6',
  '/work': 'M4 5h7v7H4zM13 5h7v7h-7zM4 14h7v6H4zM13 14h7v6h-7z',
  '/get-involved': 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z',
}

/** iOS-style floating tab bar for phones: a glass lens slides to the current tab. */
function TabBar({ path, compact }: { path: string; compact: boolean }) {
  const current = path.startsWith('/projects') ? '/work' : nav.find((n) => n.href === path)?.href ?? '/'
  const index = nav.findIndex((n) => n.href === current)
  return (
    <nav className={`tabbar glass ${compact ? 'is-compact' : ''}`} aria-label="Sections" style={{ '--tab': index } as React.CSSProperties}>
      <span className="tabbar-lens glass" aria-hidden="true" />
      {nav.map((n) => (
        <a key={n.href} href={n.href} className={current === n.href ? 'is-current' : ''} aria-current={current === n.href ? 'page' : undefined}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={tabIcons[n.href]} /></svg>
          <span>{n.href === '/' ? 'Home' : n.href === '/about' ? 'About' : n.href === '/work' ? 'Work' : 'Join'}</span>
        </a>
      ))}
    </nav>
  )
}

export function Footer() {
  const { path } = useRouter()
  const ref = useMotion<HTMLElement>(({ reduced }) => {
    if (reduced) return
    gsap.from('.footer-word .c', {
      yPercent: 100,
      stagger: 0.05,
      ease: 'none',
      scrollTrigger: { trigger: '.footer-word', start: 'top bottom', end: 'bottom bottom', scrub: 0.6 },
    })
  }, [path])
  return (
    <footer className="site-footer" ref={ref}>
      <div className="footer-top">
        <p className="footer-lede">Legions. Dar es Salaam, Tanzania.<br /><i>Hands in. Overhead out.</i></p>
        <nav aria-label="Footer">
          {nav.map((n) => <a key={n.href} href={n.href} className="ulink">{n.label}</a>)}
        </nav>
        <div className="footer-col">
          <a className="ulink" href="https://instagram.com/legions.tz" target="_blank" rel="noreferrer">Instagram</a>
          {projects.map((p) => <a key={p.slug} className="ulink" href={projectUrl(p)}>{p.name}</a>)}
        </div>
      </div>
      <div className="footer-word" aria-hidden="true">
        <Split text="LEGIONS" chars />
      </div>
      <div className="footer-bottom">
        <p>© 2026 Legions Tz. All rights reserved.</p>
        <button type="button" className="ulink" onClick={() => scrollToEl(document.body)} data-back>Back to top <Arrow dir="up-right" /></button>
      </div>
    </footer>
  )
}

/** Pointer follower for fine pointers: a dot that grows into a labelled disc over links. */
export function Cursor() {
  const ref = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReduced()) return
    document.documentElement.classList.add('has-cursor')
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    const move = (e: PointerEvent) => {
      x(e.clientX)
      y(e.clientY)
      const t = (e.target as HTMLElement).closest<HTMLElement>('a, button, [data-cursor], input, textarea')
      const mode = t?.dataset.cursor
      el.dataset.state = !t ? '' : mode === 'hide' ? 'hide' : mode ? 'label' : t.matches('input, textarea') ? 'hide' : 'link'
      setLabel(mode && mode !== 'hide' ? mode : '')
    }
    const leave = () => (el.dataset.state = 'hide')
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])
  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <span>{label}</span>
    </div>
  )
}

let firstVisit: boolean | null = null

/** First-visit loader: the mark draws itself while a counter runs, then the page is revealed. */
export function Preloader() {
  const { setReady } = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)
  const [gone, setGone] = useState(false)

  useLayoutEffect(() => {
    if (firstVisit === null) {
      try {
        firstVisit = sessionStorage.getItem('legions-loaded') !== '1'
        sessionStorage.setItem('legions-loaded', '1')
      } catch {
        firstVisit = true
      }
    }
    const seen = !firstVisit
    if (seen || prefersReduced()) {
      setGone(true)
      setReady(true)
      return
    }
    lockScroll(true)
    const state = { v: 0 }
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ paused: true })
      tl.to(state, { v: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => setCount(Math.round(state.v)) })
        .to('.mark--draw path', { strokeDashoffset: 0, duration: 1.4, stagger: 0.1, ease: 'power2.inOut' }, 0)
        .to('.mark--draw path', { fillOpacity: 1, duration: 0.6, stagger: 0.05 }, 1.2)
        .to('.loader-inner', { yPercent: -30, opacity: 0, duration: 0.6, ease: 'power3.in' }, '+=.1')
        .add(() => setReady(true))
        .to(ref.current, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'power4.inOut' }, '-=.2')
        .add(() => {
          lockScroll(false)
          setGone(true)
        })
      fonts.then(() => tl.play())
    }, ref)
    return () => ctx.revert()
  }, [setReady])

  if (gone) return null
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="loader-inner">
        <Mark draw />
        <p className="loader-word">LEGIONS</p>
        <p className="loader-count"><span>{String(count).padStart(3, '0')}</span></p>
        <p className="loader-line">For the youth who inspire.</p>
      </div>
    </div>
  )
}
