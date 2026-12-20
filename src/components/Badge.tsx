/** The scalloped pink badge from the LRP '27 slides. */
export default function Badge({ size = 120, children, label }: { size?: number; children?: React.ReactNode; label?: string }) {
  return (
    <div data-badge style={{ position: 'relative', width: size, height: size, display: 'grid', placeItems: 'center', flex: 'none' }}>
      <svg viewBox="0 0 100 100" aria-hidden={label ? undefined : true} role={label ? 'img' : undefined} aria-label={label} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', filter: 'drop-shadow(0 10px 16px rgba(30,0,8,.35))' }}>
        <rect x="14" y="14" width="72" height="72" rx="5" fill="#d693ae" />
        <circle cx="50" cy="50" r="45" fill="#d693ae" />
      </svg>
      <span style={{ position: 'relative', fontWeight: 700, color: 'var(--ink)', textAlign: 'center', lineHeight: 1.05, padding: '0 10%' }}>{children}</span>
    </div>
  )
}
