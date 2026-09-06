import { notFound } from 'next/navigation'
import Link from 'next/link'
import { projects, getProjectBySlug } from '@/lib/projects'
import type { Metadata } from 'next'
import GlassSurface from '@/components/GlassSurface'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import FieldLog from '@/components/FieldLog'
import NextProjectSwipe from '@/components/NextProjectSwipe'
import { MotionCopy, MotionHeading } from '@/components/PageMotion'
import ProjectGallerySequence from '@/components/ProjectGallerySequence'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const project = getProjectBySlug(params.slug)
  if (!project) return { title: 'Project Not Found' }
  return {
    title: project.title,
    description: project.description,
  }
}

function StatBlock({
  value,
  label,
}: {
  value: string
  label: string
}) {
  return (
    <div className="project-detail-stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function ProjectPage({
  params,
}: {
  params: { slug: string }
}) {
  const project = getProjectBySlug(params.slug)
  if (!project) notFound()
  const currentIndex = projects.findIndex((item) => item.slug === project.slug)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  const [firstImage, secondImage, thirdImage] = project.images

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionCopy>
            <Link href="/what-we-do" className="back-link">
              Back to what we do
            </Link>
          </MotionCopy>
          <MotionHeading>
            <span className="label" style={{ display: 'block', marginTop: '2rem' }}>
              {project.subtitle}
            </span>
            <h1 className="page-title">{project.title}</h1>
          </MotionHeading>
          <MotionCopy>
            <p className="page-subtitle">{project.location}</p>
          </MotionCopy>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <GlassSurface className={`project-detail-shell project-detail-shell--${project.layout}`}>
            {project.layout === 'numbers' && (
              <div className="project-detail-layout project-detail-layout--numbers">
                <div>
                  <div className="project-detail-hero-tag">Numbers first</div>
                  <div className="project-detail-hero-number">{project.stats[0]?.value}</div>
                  <p className="project-detail-hero-copy">{project.description}</p>
                  <div className="project-detail-stats">
                    {project.stats.map((stat) => (
                      <StatBlock key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                  </div>
                </div>
                <div className="project-detail-visual project-detail-visual--split">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={firstImage} alt={project.title} />
                  <div className="project-detail-visual-stack">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={secondImage} alt={project.title} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={thirdImage} alt={project.title} />
                  </div>
                </div>
              </div>
            )}

            {project.layout === 'gallery' && (
              <div className="project-detail-layout project-detail-layout--gallery">
                <div className="project-detail-visual project-detail-visual--before-after">
                  {project.compareImages ? (
                    <BeforeAfterSlider
                      before={project.compareImages.before}
                      after={project.compareImages.after}
                      alt={project.title}
                    />
                  ) : (
                    <div className="project-detail-before-after">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={firstImage} alt={project.title} />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={secondImage} alt={project.title} />
                    </div>
                  )}
                  <span className="project-detail-visual-caption">Gallery led, before and after.</span>
                </div>
                <div>
                  <p className="project-detail-hero-copy">{project.description}</p>
                  <div className="project-detail-stats">
                    {project.stats.map((stat) => (
                      <StatBlock key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                  </div>
                  <p className="project-detail-note">{project.impactNote}</p>
                </div>
              </div>
            )}

            {project.layout === 'horizontal' && (
              <div className="project-detail-layout project-detail-layout--horizontal">
                <div>
                  <div className="project-detail-hero-tag">Map the coast</div>
                  <p className="project-detail-hero-copy">{project.description}</p>
                  <div className="project-detail-stats">
                    {project.stats.map((stat) => (
                      <StatBlock key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                  </div>
                </div>
                <div className="project-detail-rail" aria-label="Beach cleanup images">
                  {project.images.map((src, index) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={`${project.title} photo ${index + 1}`} />
                  ))}
                </div>
                <p className="project-detail-note">{project.impactNote}</p>
              </div>
            )}

            {project.layout === 'counter' && (
              <div className="project-detail-layout project-detail-layout--counter">
                <div className="project-detail-counter">
                  <span className="project-detail-hero-tag">Growing count</span>
                  <div className="project-detail-hero-number">{project.stats[0]?.value}</div>
                  <p className="project-detail-hero-copy">{project.description}</p>
                </div>
                <div className="project-detail-visual project-detail-visual--tall">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={firstImage} alt={project.title} />
                </div>
                <div className="project-detail-stats">
                  {project.stats.map((stat) => (
                    <StatBlock key={stat.label} value={stat.value} label={stat.label} />
                  ))}
                </div>
              </div>
            )}

            {project.layout === 'narrative' && (
              <div className="project-detail-layout project-detail-layout--narrative">
                <div className="project-detail-visual project-detail-visual--hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={firstImage} alt={project.title} />
                </div>
                <div>
                  <div className="project-detail-hero-tag">Human first</div>
                  <p className="project-detail-hero-copy">{project.description}</p>
                  <blockquote className="project-detail-quote">{project.impactNote}</blockquote>
                  <div className="project-detail-stats">
                    {project.stats.map((stat) => (
                      <StatBlock key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </GlassSurface>

          <div className="project-detail-copy">
            <h2 className="project-detail-section-title">{project.headline}</h2>
            {project.body.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            <p className="note">{project.impactNote}</p>
          </div>

          {project.slug === 'ramadhan' && <FieldLog entries={project.fieldLog} />}

          <div style={{ marginTop: '4rem' }}>
            <h2 className="project-detail-section-title">Gallery</h2>
            {project.slug === 'ujasiri-house' ? (
              <div className="project-detail-visual project-detail-visual--before-after">
                <BeforeAfterSlider
                  before={project.compareImages?.before ?? firstImage}
                  after={project.compareImages?.after ?? secondImage}
                  alt={project.title}
                />
                <span className="project-detail-visual-caption">Before and after anchor.</span>
              </div>
            ) : null}
            {project.slug === 'ujasiri-house' && project.secondaryCompareImages ? (
              <div className="project-detail-visual project-detail-visual--before-after" style={{ marginTop: '1.5rem' }}>
                <BeforeAfterSlider
                  before={project.secondaryCompareImages.before}
                  after={project.secondaryCompareImages.after}
                  alt={`${project.title} detail`}
                />
                <span className="project-detail-visual-caption">Second renovation pair.</span>
              </div>
            ) : null}
            <ProjectGallerySequence
              slug={project.slug}
              title={project.title}
              images={project.images}
              galleryImages={
                project.slug === 'ujasiri-house'
                  ? project.images.slice(4)
                  : project.images
              }
            />
          </div>

          {project.slug !== 'ramadhan' && <FieldLog entries={project.fieldLog} />}

          <div style={{ marginTop: '5rem' }}>
            <NextProjectSwipe
              href={`/what-we-do/${nextProject.slug}`}
              title={nextProject.title}
              subtitle={nextProject.subtitle}
              image={nextProject.images[0]}
            />
          </div>
        </div>
      </section>
    </>
  )
}
