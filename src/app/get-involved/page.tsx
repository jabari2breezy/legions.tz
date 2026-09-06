import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import MagneticButton from '@/components/MagneticButton'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'
import { readContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Get Involved',
  description:
    'Find your place at Legions. Volunteer, donate, or join a project in Dar es Salaam, Tanzania.',
}

export default function GetInvolvedPage() {
  const content = readContent()
  const getInvolved = content.getInvolved

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {getInvolved.eyebrow}
            </span>
            <h1 className="page-title">{getInvolved.title}</h1>
          </MotionHeading>
          <MotionCopy>
            <p className="page-subtitle">{getInvolved.intro}</p>
          </MotionCopy>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '760px' }}>
            <MotionCopy>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.125rem' }}>
                {getInvolved.body}
              </p>
            </MotionCopy>
          </div>
          <div className="method-grid" style={{ marginTop: '3rem' }}>
            {getInvolved.links.map((link, i) => (
              <GlassSurface key={link.href} className="method-card">
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '2.25rem',
                    height: '2.25rem',
                    borderRadius: '0.6rem',
                    border: '1px solid var(--border-accent)',
                    background: 'rgba(0, 245, 212, 0.08)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    color: 'var(--accent)',
                    marginBottom: '0.875rem',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3>{link.label}</h3>
                <p>{link.body}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <MagneticButton href={link.href} className="btn-secondary">
                    {link.label} →
                  </MagneticButton>
                </div>
              </GlassSurface>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}