import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { projects, projectUrl } from './data'
import { gsap, prefersReduced, scrollToTop, ScrollTrigger, lockScroll } from './lib/motion'

type Router = { path: string; navigate: (href: string) => void; ready: boolean; setReady: (v: boolean) => void }
const Ctx = createContext<Router>({ path: '/', navigate: () => {}, ready: false, setReady: () => {} })
export const useRouter = () => useContext(Ctx)

/**
 * A small history router with a curtain transition between pages:
 * the cyan sheet rises, the page swaps underneath, the navy sheet lifts away.
 */
export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(() => window.location.pathname)
  const [ready, setReady] = useState(false)
  const busy = useRef(false)
  const curtain = useRef<HTMLDivElement>(null)

  const swap = useCallback((next: string, push: boolean) => {
    const url = new URL(next, window.location.origin)
    if (push) history.pushState({}, '', url.pathname + url.search + url.hash)
    scrollToTop()
    flushSync(() => setPath(url.pathname))
    scrollToTop()
    ScrollTrigger.refresh()
  }, [])

  /** Shared-element move: the clicked photograph grows to fill the screen and becomes the next page's backdrop. */
  const flip = useCallback(
    (href: string, img: HTMLImageElement) => {
      busy.current = true
      lockScroll(true)
      const r = img.getBoundingClientRect()
      const radius = getComputedStyle(img.parentElement ?? img).borderRadius
      const ghost = document.createElement('div')
      ghost.className = 'flip-ghost'
      ghost.innerHTML = `<img src="${img.currentSrc || img.src}" alt="">`
      Object.assign(ghost.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: radius })
      document.body.appendChild(ghost)
      gsap
        .timeline({
          onComplete: () => {
            ghost.remove()
            busy.current = false
            lockScroll(false)
          },
        })
        .to('main', { opacity: 0, scale: 0.96, duration: 0.5, ease: 'power3.in' }, 0)
        .to(ghost, { left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: 0.95, ease: 'expo.inOut' }, 0)
        .from(ghost.querySelector('img'), { scale: 1.15, duration: 1.1, ease: 'expo.inOut' }, 0)
        .add(() => swap(href, true))
        .fromTo('main', { opacity: 0, scale: 1 }, { opacity: 1, duration: 0.01, clearProps: 'opacity,scale,transform' })
        .to(ghost, { opacity: 0, duration: 0.7, ease: 'power2.out' }, '+=.25')
    },
    [swap],
  )

  const go = useCallback(
    (href: string, push = true, img?: HTMLImageElement | null) => {
      const url = new URL(href, window.location.origin)
      if (url.pathname === window.location.pathname) {
        if (push) scrollToTop()
        return
      }
      if (busy.current) return
      const el = curtain.current
      if (!el || prefersReduced()) return swap(href, push)
      if (img && push) return flip(href, img)
      busy.current = true
      lockScroll(true)
      const sheets = el.querySelectorAll('.curtain-sheet')
      const label = el.querySelector('.curtain-label')
      gsap
        .timeline({
          onComplete: () => {
            busy.current = false
            lockScroll(false)
            gsap.set(el, { visibility: 'hidden' })
          },
        })
        .set(el, { visibility: 'visible' })
        .fromTo(sheets, { yPercent: 100 }, { yPercent: 0, duration: 0.75, stagger: 0.08, ease: 'power4.inOut' })
        .fromTo(label, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }, '-=.35')
        .add(() => swap(href, push))
        .to(label, { yPercent: -120, opacity: 0, duration: 0.45, ease: 'power3.in' }, '+=.15')
        .to([...sheets].reverse(), { yPercent: -100, duration: 0.8, stagger: 0.08, ease: 'power4.inOut' }, '-=.2')
    },
    [swap, flip],
  )

  useEffect(() => {
    const title: Record<string, string> = { '/about': 'Who we are', '/work': 'Proof of work', '/get-involved': 'Get involved' }
    const project = projects.find((p) => projectUrl(p) === path)?.name
    document.title = (title[path] ?? project ? (title[path] ?? project) + ' — ' : '') + 'LEGIONS — For the youth who inspire'
  }, [path])

  useEffect(() => {
    const onPop = () => go(window.location.pathname, false)
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement).closest('a')
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return
      const href = a.getAttribute('href')
      if (!href || !href.startsWith('/') || href.startsWith('//') || href.startsWith('/api')) return
      e.preventDefault()
      const img = a.matches('[data-flip]') ? (a.querySelector<HTMLImageElement>('[data-flip-img]') ?? a.querySelector('img')) : null
      go(href, true, img)
    }
    window.addEventListener('popstate', onPop)
    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', onPop)
      document.removeEventListener('click', onClick)
    }
  }, [go])

  const labels: Record<string, string> = { '/': 'Home', '/about': 'Who we are', '/work': 'Proof of work', '/get-involved': 'Get involved' }
  const [target, setTarget] = useState('')
  const navigate = useCallback(
    (href: string) => {
      setTarget(labels[href] ?? 'Field note')
      go(href)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [go],
  )
  useEffect(() => {
    const capture = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      const href = a?.getAttribute('href')
      if (href?.startsWith('/')) setTarget(a?.dataset.label ?? labels[href] ?? 'Field note')
    }
    document.addEventListener('click', capture, true)
    return () => document.removeEventListener('click', capture, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Ctx.Provider value={{ path, navigate, ready, setReady }}>
      {children}
      <div className="curtain" ref={curtain} aria-hidden="true">
        <div className="curtain-sheet curtain-sheet--cyan" />
        <div className="curtain-sheet curtain-sheet--navy">
          <span className="curtain-label">{target}</span>
        </div>
      </div>
    </Ctx.Provider>
  )
}
