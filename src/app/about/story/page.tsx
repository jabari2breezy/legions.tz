import type { Metadata } from 'next'
import { readContent } from '@/lib/content'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'How Legions began in 2022 and grew into a youth volunteer collective across Dar es Salaam, Tanzania.',
}

export default function StoryPage() {
  const content = readContent()
  const story = content.story

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              {story.eyebrow}
            </span>
            <h1 className="page-title">{story.title}</h1>
          </MotionHeading>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gap: '1.25rem', maxWidth: '720px' }}>
            {story.paragraphs.map((text, i) => (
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
