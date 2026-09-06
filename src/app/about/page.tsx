import type { Metadata } from 'next'
import Link from 'next/link'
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

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '760px' }}>
            {content.pillars
              .filter((p) => p.slug === 'about')
              .map((p) => (
                <p
                  key={p.slug}
                  style={{ color: 'var(--text-muted)', lineHeight: '1.85', fontSize: '1.125rem' }}
                >
                  {p.intro}
                </p>
              ))}
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.85', fontSize: '1.125rem' }}>
              Legions began in 2022 with a small group of students who chose not to wait
              for permission to be useful. What started as friends helping around their
              neighborhood has become steady work across the city, from Ramadhan food
              drives to housing renovation and tree planting.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {content.values.eyebrow}
            </span>
            <h2 className="section-heading">{content.values.title}</h2>
          </MotionHeading>
          <div className="method-grid">
            {content.values.items.map((item) => (
              <GlassSurface key={item.title} className="method-card">
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </GlassSurface>
            ))}
          </div>
          <CenterLink href={content.values.href} label="Read our values" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {content.impact.eyebrow}
            </span>
            <h2 className="section-heading">{content.impact.title}</h2>
          </MotionHeading>
          <MotionCopy>
            <p className="section-intro section-intro--quiet">{content.impact.intro}</p>
          </MotionCopy>
          <div className="method-grid">
            {content.impact.items.map((item) => (
              <GlassSurface key={item.number} className="method-card">
                <h3 style={{ fontSize: '2.5rem', color: 'var(--accent)' }}>{item.number}</h3>
                <h4 style={{ margin: '0.25rem 0 0.75rem' }}>{item.label}</h4>
                <p>{item.context}</p>
              </GlassSurface>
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
                them. Come read more, or find your place in the work.
              </p>
              <div className="cta-buttons">
                <MagneticButton href="/get-involved/volunteer" className="btn-primary">
                  Volunteer with us
                </MagneticButton>
                <MagneticButton href="/about/story" className="btn-secondary">
                  Read our story
                </MagneticButton>
              </div>
            </div>
          </GlassSurface>
        </div>
      </section>
    </>
  )
}

function CenterLink({ href, label }: { href: string; label: string }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
      <Link href={href} className="btn-secondary">
        {label}
      </Link>
    </div>
  )
}
