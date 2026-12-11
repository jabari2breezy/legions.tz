import { useEffect, useRef, useState } from 'react'
import type { GlassMark, Pose } from '../three/GlassMark'
import { prefersReduced, ScrollTrigger } from '../lib/motion'
import { useReady } from './primitives'

function webglOk() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Mounts the glass mark into a canvas. three.js loads on demand so the first paint
 * never waits on it; without WebGL the rendered mark image stands in.
 */
export default function Hero3D({ pose, trigger, className = '' }: { pose: Pose; trigger?: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<GlassMark | null>(null)
  const [failed, setFailed] = useState(false)
  const [shown, setShown] = useState(false)
  const ready = useReady()

  useEffect(() => {
    if (!ready) return
    if (!webglOk()) return setFailed(true)
    let alive = true
    let cleanup = () => {}
    import('../three/GlassMark')
      .then(({ GlassMark }) => {
        if (!alive || !canvas.current) return
        const gm = new GlassMark(canvas.current, pose)
        scene.current = gm
        setShown(true)
        if (prefersReduced()) {
          gm.still()
          const onResize = () => {
            gm.resize()
            gm.still()
          }
          window.addEventListener('resize', onResize)
          cleanup = () => window.removeEventListener('resize', onResize)
          return
        }
        gm.start()
        const onResize = () => gm.resize()
        const onMove = (e: PointerEvent) => gm.setPointer((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
        const onTilt = (e: DeviceOrientationEvent) => {
          if (e.gamma == null || e.beta == null) return
          gm.setPointer(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)))
        }
        window.addEventListener('resize', onResize)
        window.addEventListener('pointermove', onMove)
        window.addEventListener('deviceorientation', onTilt)
        const st = trigger
          ? ScrollTrigger.create({ trigger, start: 'top top', end: 'bottom bottom', onUpdate: (s) => gm.setScroll(s.progress) })
          : null
        // pause rendering while the canvas is off screen
        const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? gm.start() : gm.stop()))
        io.observe(canvas.current)
        cleanup = () => {
          window.removeEventListener('resize', onResize)
          window.removeEventListener('pointermove', onMove)
          window.removeEventListener('deviceorientation', onTilt)
          st?.kill()
          io.disconnect()
        }
      })
      .catch(() => setFailed(true))
    return () => {
      alive = false
      cleanup()
      scene.current?.dispose()
      scene.current = null
    }
  }, [pose, trigger, ready])

  return (
    <div className={`hero3d hero3d--${pose} ${shown ? 'is-shown' : ''} ${className}`} aria-hidden="true">
      {failed ? <img className="hero3d-fallback" src="/legions-mark.png" alt="" /> : <canvas ref={canvas} />}
    </div>
  )
}
