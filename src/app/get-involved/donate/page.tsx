import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import { readContent } from '@/lib/content'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: 'Donate',
  description:
    'Give directly to the work. Airtel Money donations to Legions go straight to food, materials, and supplies in Dar es Salaam.',
}

export default function DonatePage() {
  const content = readContent()
  const donate = content.donate

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              Donate
            </span>
            <h1 className="page-title">{donate.title}</h1>
          </MotionHeading>
          <MotionCopy>
            <p className="page-subtitle">{donate.intro}</p>
          </MotionCopy>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '640px' }}>
            <GlassSurface className="detail-panel">
              <h2 className="project-detail-section-title">{donate.methodHeading}</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.85', fontSize: '1.0625rem' }}>
                {donate.methodBody}
              </p>
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1.25rem',
                  borderRadius: '1rem',
                  border: '1px solid var(--border-accent)',
                  background: 'rgba(0, 245, 212, 0.06)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.75rem',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: 'var(--accent)',
                  }}
                >
                  {donate.number}
                </div>
                <div style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                  {donate.name}
                </div>
                <div
                  style={{
                    marginTop: '1.5rem',
                    fontSize: '0.875rem',
                    color: 'var(--text-subtle)',
                    lineHeight: '1.7',
                  }}
                >
                  <p>
                    Airtel Money. Send any amount to the number above, and it goes straight
                    to the current project fund. Every project publishes what it raised and
                    how it was spent.
                  </p>
                </div>
              </div>
            </GlassSurface>
          </div>
        </div>
      </section>
    </>
  )
}