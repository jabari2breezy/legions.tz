import type { Metadata } from 'next'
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
          <div className="flow-list" style={{ marginTop: '3rem', maxWidth: '820px' }}>
            {getInvolved.links.map((link, i) => (
              <div className="flow-item" key={link.href}>
                <div className="flow-item__top">
                  <span className="flow-item__index">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{link.label}</h3>
                </div>
                <p>{link.body}</p>
                <div style={{ marginTop: '1.25rem' }}>
                  <MagneticButton href={link.href} className="btn-secondary">
                    {link.label} →
                  </MagneticButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}