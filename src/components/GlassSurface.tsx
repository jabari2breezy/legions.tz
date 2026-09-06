import type { ReactNode } from 'react'

type GlassSurfaceProps = {
  className?: string
  children: ReactNode
}

export default function GlassSurface({
  className = '',
  children,
}: GlassSurfaceProps) {
  return <div className={`glass-surface ${className}`.trim()}>{children}</div>
}