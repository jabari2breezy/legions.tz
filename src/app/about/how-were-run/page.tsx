import type { Metadata } from 'next'
import { readContent } from '@/lib/content'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: "How We're Run",
  description:
    'How Legions is run: no paid staff, no office, no overhead. Young, self-funded, and hands-on.',
}

export default function HowWereRunPage() {
  const content = readContent()
  const how = content.howWereRun

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {how.eyebrow}
            </span>
            <h1 className="page-title">{how.title}</h1>
          </MotionHeading>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '720px' }}>
            {how.paragraphs.map((text, i) => (
              <MotionCopy key={i}>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.125rem' }}>
                  {text}
                </p>
              </MotionCopy>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
