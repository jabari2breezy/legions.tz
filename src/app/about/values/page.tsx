import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import { readContent } from '@/lib/content'
import { MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: 'Our Values',
  description:
    'The values that guide how Legions works: transparency, action, opportunity for everyone, and community first.',
}

export default function ValuesPage() {
  const content = readContent()
  const values = content.values

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {values.eyebrow}
            </span>
            <h1 className="page-title">{values.title}</h1>
          </MotionHeading>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '800px' }}>
            {values.items.map((item, i) => (
              <GlassSurface key={item.title} className="detail-panel">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '2.5rem',
                      height: '2.5rem',
                      borderRadius: '0.75rem',
                      border: '1px solid var(--border-accent)',
                      background: 'rgba(0, 245, 212, 0.08)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '0.875rem',
                      color: 'var(--accent)',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2
                    style={{
                      fontSize: '1.5rem',
                      textTransform: 'none',
                      letterSpacing: 'normal',
                      lineHeight: '1.3',
                    }}
                  >
                    {item.title}
                  </h2>
                </div>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    lineHeight: '1.85',
                    fontSize: '1.0625rem',
                  }}
                >
                  {item.body}
                </p>
              </GlassSurface>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
