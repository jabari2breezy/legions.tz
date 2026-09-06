import type { Metadata } from 'next'
import SignupForm from '@/components/SignupForm'
import { readContent } from '@/lib/content'
import { MotionHeading } from '@/components/PageMotion'

export const metadata: Metadata = {
  title: 'Join',
  description:
    'Tell Legions your name, email, and why you want to help. Volunteer in Dar es Salaam.',
}

export default function JoinPage() {
  const content = readContent()
  const join = content.join

  return (
    <>
      <section className="page-banner">
        <div className="container page-banner-content">
          <MotionHeading>
            <span className="label" data-scroll-title>
              Join a project
            </span>
            <h1 className="page-title">{join.title}</h1>
          </MotionHeading>
          <p className="page-subtitle">{join.intro}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="signup-page-grid signup-page-grid--single">
            <SignupForm
              type="interest"
              source="join page"
              heading={join.formHeading}
              description={join.formBody}
              submitLabel="Send my details"
            />
          </div>
        </div>
      </section>
    </>
  )
}