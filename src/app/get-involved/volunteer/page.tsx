import type { Metadata } from 'next'
import SignupForm from '@/components/SignupForm'
import { readContent } from '@/lib/content'
import { MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: 'Volunteer',
  description:
    'Sign up to volunteer with Legions Club in Dar es Salaam. Your details go straight into the volunteer sheet.',
}

export default function VolunteerPage() {
  const content = readContent()
  const volunteer = content.volunteer

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              Volunteer
            </span>
            <h1 className="page-title">{volunteer.title}</h1>
          </MotionHeading>
          <p className="page-subtitle">{volunteer.intro}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="volunteer-page-layout">
            <SignupForm
              type="volunteer"
              source="volunteer page"
              heading={volunteer.formHeading}
              description={volunteer.formBody}
              submitLabel="Sign up to volunteer"
            />
          </div>
        </div>
      </section>
    </>
  )
}