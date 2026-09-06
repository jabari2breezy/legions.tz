import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'
import ProjectPreviewCard from '@/components/ProjectPreviewCard'
import { projects } from '@/lib/projects'
import { CAUSES, IMPACT } from '@/lib/causes'

export const metadata: Metadata = {
  title: 'What We Do',
  description:
    'The causes Legions serves and the projects behind them: feeding families, restoring coastlines, planting trees, and building what a neighborhood can keep.',
}

export default function WhatWeDoPage() {
  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              What we do
            </span>
            <h1 className="page-title">
              Feeding families. Restoring coastlines. Planting trees. Building what a
              neighborhood can keep.
            </h1>
          </MotionHeading>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              Our causes
            </span>
            <h2 className="section-heading">The causes we serve</h2>
          </MotionHeading>
          <MotionCopy>
            <p className="section-intro section-intro--quiet">
              Legions has worked across the causes our city needs most.
            </p>
          </MotionCopy>
          <div className="method-grid">
            {CAUSES.map((cause, i) => (
              <GlassSurface key={cause} className="method-card">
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
                <h3>{cause}</h3>
              </GlassSurface>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionHeading>
            <span className="label" data-scroll-title>
              Impact by the numbers
            </span>
            <h2 className="section-heading">What the work adds up to</h2>
          </MotionHeading>
          <MotionCopy>
            <p className="section-intro section-intro--quiet">
              Every number here carries the story behind it.
            </p>
          </MotionCopy>
          <div className="method-grid">
            {IMPACT.map((item) => (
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
          <MotionHeading>
            <span className="label" data-scroll-title>
              Featured projects
            </span>
            <h2 className="section-heading">Proof of work</h2>
          </MotionHeading>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectPreviewCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
