import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import MagneticButton from '@/components/MagneticButton'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'
import { readContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Who Legions is and why it started. A youth volunteer collective in Dar es Salaam, Tanzania.',
}

export default function AboutPage() {
  const content = readContent()
  const { story, values, howWereRun } = content

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {content.identity.eyebrow}
            </span>
            <h1 className="page-title">{content.identity.openLine}</h1>
          </MotionHeading>
          <MotionCopy>
            <p className="page-subtitle">{content.identity.short}</p>
          </MotionCopy>
        </div>
      </section>

      <section className="section" id="story" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {story.eyebrow}
            </span>
            <h2 className="section-heading">{story.title}</h2>
          </MotionHeading>
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '760px' }}>
            {story.paragraphs.map((text, i) => (
              <MotionCopy key={i}>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    lineHeight: '1.9',
                    fontSize: '1.125rem',
                  }}
                >
                  {text}
                </p>
              </MotionCopy>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="values">
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {values.eyebrow}
            </span>
            <h2 className="section-heading">{values.title}</h2>
          </MotionHeading>
          <div className="flow-list" style={{ maxWidth: '820px' }}>
            {values.items.map((item, i) => (
              <div className="flow-item" key={item.title}>
                <div className="flow-item__top">
                  <span className="flow-item__index">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                </div>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="how-were-run">
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {howWereRun.eyebrow}
            </span>
            <h2 className="section-heading">{howWereRun.title}</h2>
          </MotionHeading>
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '760px' }}>
            {howWereRun.paragraphs.map((text, i) => (
              <MotionCopy key={i}>
                <p
                  style={{
                    color: 'var(--text-muted)',
                    lineHeight: '1.9',
                    fontSize: '1.125rem',
                  }}
                >
                  {text}
                </p>
              </MotionCopy>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <GlassSurface className="cta-card">
            <div style={{ position: 'relative', zIndex: 1 }}>
              <h2
                className="section-heading"
                style={{ margin: '0 auto', textAlign: 'center' }}
              >
                There is room for you here.
              </h2>
              <p className="cta-body">
                Our story and our values only mean something when more people carry
                them. Come see the work, or find your place in it.
              </p>
              <div className="cta-buttons">
                <MagneticButton href="/get-involved/volunteer" className="btn-primary">
                  Volunteer with us
                </MagneticButton>
                <MagneticButton href="/what-we-do" className="btn-secondary">
                  See the work
                </MagneticButton>
              </div>
            </div>
          </GlassSurface>
        </div>
      </section>
    </>
  )
}