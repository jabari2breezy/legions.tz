import type { Metadata } from 'next'
import FormPage from '@/components/FormPage'
import { readContent } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Volunteer',
  description: 'Sign up to volunteer with Legions in Dar es Salaam.',
}

export default function VolunteerPage() {
  const v = readContent().volunteer
  return (
    <FormPage
      eyebrow="Volunteer"
      title={v.title}
      intro={v.intro}
      form={{ type: 'volunteer', source: 'volunteer page', heading: v.formHeading, description: v.formBody, submitLabel: 'Sign up to volunteer' }}
    />
  )
}
