import type { Metadata } from 'next'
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
          <ul className="cause-list">
            {CAUSES.map((cause) => (
              <li key={cause}>{cause}</li>
            ))}
          </ul>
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
          <div className="stat-rows">
            {IMPACT.map((item) => (
              <div className="stat-row" key={item.number + item.label}>
                <div className="stat-value">{item.number}</div>
                <div className="stat-row__copy">
                  <h4>{item.label}</h4>
                  <p>{item.context}</p>
                </div>
              </div>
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