'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'

/**
 * Loads the motion layer after first paint (GSAP, ScrollTrigger, SplitText and
 * Lenis arrive in a separate chunk), restarts it on every route, and runs the
 * page wipe. If anything fails, the page stays fully visible.
 */
export default function MotionRoot() {
  const pathname = usePathname()
  const router = useRouter()
  const overlay = useRef<HTMLDivElement>(null)
  const tx = useRef<typeof import('@/animations/transitions') | null>(null)

  // Start the systems for this page, after fonts are ready so SplitText measures real lines.
  useEffect(() => {
    let cleanup: (() => void) | undefined
    let cancelled = false
    const start = async () => {
      try {
        await document.fonts?.ready
        const [{ initMotion }, transitions] = await Promise.all([import('@/animations/init'), import('@/animations/transitions')])
        if (cancelled) return
        tx.current = transitions
        const scope = document.querySelector<HTMLElement>('main') ?? document.body
        if (location.hash) document.querySelector(location.hash)?.scrollIntoView()
        else window.scrollTo(0, 0)
        cleanup = initMotion(scope)
        if (overlay.current) transitions.wipeIn(overlay.current)
      } catch (err) {
        document.documentElement.classList.remove('motion-pending')
        console.warn('Motion layer did not start', err)
      }
    }
    start()
    return () => { cancelled = true; cleanup?.() }
  }, [pathname])

  // Cover internal navigations with the wipe, then route.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = tx.current
      if (!t || !overlay.current) return
      const href = t.internalTarget(e)
      if (!href) return
      e.preventDefault()
      t.wipeOut(overlay.current, () => router.push(href, { scroll: false }))
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [router])

  return (
    <div ref={overlay} className="page-wipe" aria-hidden="true">
      <img src="/images/mark-cream.png" alt="" width={92} height={86} />
    </div>
  )
}
