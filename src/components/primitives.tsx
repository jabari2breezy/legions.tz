import { Fragment, useEffect, useRef, useState } from 'react'
import type { ElementType, ReactNode } from 'react'
import { markParts, partPath } from '../lib/mark'
import { gsap, isTouch, prefersReduced } from '../lib/motion'
import { useRouter } from '../router'

/** Splits text into masked words (and optionally characters) for line and letter reveals. */
export function Split({ text, chars = false, className = '', as: Tag = 'span' }: { text: string; chars?: boolean; className?: string; as?: ElementType }) {
  return (
    <Tag className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((word, wi, all) => (
        <Fragment key={wi}>
          <span className="w" aria-hidden="true">
            <span className="wi">
              {chars ? [...word].map((c, ci) => <span className="c" key={ci}>{c}</span>) : word}
            </span>
          </span>
          {wi < all.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  )
}

export function Mark({ className = '', draw = false }: { className?: string; draw?: boolean }) {
  return (
    <svg className={`mark ${draw ? 'mark--draw' : ''} ${className}`} viewBox="-1.18 -1.26 2.4 2.42" aria-hidden="true">
      {markParts.map((p) => (
        <path key={p.id} d={partPath(p)} pathLength={1} className={`mark-${p.tone}`} />
      ))}
    </svg>
  )
}

export function Arrow({ dir = 'right' }: { dir?: 'right' | 'down' | 'up-right' | 'left' }) {
  const r = { right: 0, down: 90, 'up-right': -45, left: 180 }[dir]
  return (
    <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${r}deg)` }}>
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** A pill link whose label rolls on hover and which leans toward the pointer. */
export function Magnetic({ href, children, className = '', onClick, label }: { href: string; children: ReactNode; className?: string; onClick?: (e: React.MouseEvent) => void; label?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || isTouch() || prefersReduced()) return
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1,.4)' })
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1,.4)' })
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - r.left - r.width / 2) * 0.28)
      y((e.clientY - r.top - r.height / 2) * 0.35)
    }
    const leave = () => {
      x(0)
      y(0)
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
    }
  }, [])
  return (
    <a ref={ref} href={href} className={`pill ${className}`} onClick={onClick} data-label={label} data-cursor="hide">
      <span className="pill-roll">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  )
}

/** Dar es Salaam local time, the small live detail in the header. */
export function useDarTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Dar_es_Salaam' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return t
}

export function useReady() {
  return useRouter().ready
}
