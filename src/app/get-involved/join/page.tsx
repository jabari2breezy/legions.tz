import type { Metadata } from 'next'
import FormPage from '@/components/FormPage'
import { readContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Join',
  description: 'Tell Legions your name, email, and why you want to help.',
}

export default function JoinPage() {
  const j = readContent().join
  return (
    <FormPage
      eyebrow="Join a project"
      title={j.title}
      intro={j.intro}
      form={{ type: 'interest', source: 'join page', heading: j.formHeading, description: j.formBody, submitLabel: 'Send my details' }}
    />
  )
}
