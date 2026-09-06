import fs from 'fs'
import path from 'path'

export type SiteContent = {
  site: {
    brandLine: string
    heroHeadline: string
    heroSubhead: string
    footerMeta: string
    instagramHandle: string
    instagramUrl: string
    copyrightText: string
  }
  identity: {
    eyebrow: string
    openLine: string
    short: string
  }
  pillars: {
    slug: string
    label: string
    title: string
    href: string
    intro: string
  }[]
  story: {
    eyebrow: string
    title: string
    slug: string
    href: string
    paragraphs: string[]
  }
  values: {
    eyebrow: string
    title: string
    slug: string
    href: string
    items: { title: string; body: string }[]
  }
  howWereRun: {
    eyebrow: string
    title: string
    slug: string
    href: string
    paragraphs: string[]
  }
  causes: {
    eyebrow: string
    title: string
    intro: string
    items: string[]
  }
  impact: {
    eyebrow: string
    title: string
    intro: string
    items: { number: string; label: string; context: string }[]
  }
  getInvolved: {
    eyebrow: string
    title: string
    intro: string
    body: string
    links: { label: string; href: string; body: string }[]
  }
  volunteer: {
    title: string
    intro: string
    formHeading: string
    formBody: string
  }
  donate: {
    title: string
    intro: string
    methodHeading: string
    methodBody: string
    number: string
    name: string
  }
  join: {
    title: string
    intro: string
    formHeading: string
    formBody: string
  }
}

const contentPath = path.join(process.cwd(), 'src', 'content', 'site.json')

export function getDefaultContent(): SiteContent {
  return {
    site: {
      brandLine: 'For the youth who inspire.',
      heroHeadline: 'LEGIONS',
      heroSubhead: 'For the youth who inspire',
      footerMeta: 'Legions. Dar es Salaam, Tanzania.',
      instagramHandle: '@legions.tz',
      instagramUrl: 'https://instagram.com/legions.tz',
      copyrightText: '© 2026 Legions Tz. All rights reserved.',
    },
    identity: {
      eyebrow: 'Who we are',
      openLine: 'Legions is people who give their time because their city asked for it.',
      short: 'We are not waiting for permission to be useful.',
    },
    pillars: [],
    story: { eyebrow: 'Our Story', title: 'Our Story', slug: 'story', href: '/about/story', paragraphs: [] },
    values: { eyebrow: 'Our Values', title: 'How we see the work', slug: 'values', href: '/about/values', items: [] },
    howWereRun: { eyebrow: "How We're Run", title: 'Young, self-funded, hands-on', slug: 'how-were-run', href: '/about/how-were-run', paragraphs: [] },
    causes: { eyebrow: 'Our Causes', title: 'The causes we serve', intro: '', items: [] },
    impact: { eyebrow: 'Impact by the numbers', title: 'What the work adds up to', intro: '', items: [] },
    getInvolved: {
      eyebrow: 'Get Involved',
      title: 'Find your place at Legions',
      intro: '',
      body: '',
      links: [],
    },
    volunteer: { title: '', intro: '', formHeading: '', formBody: '' },
    donate: { title: '', intro: '', methodHeading: '', methodBody: '', number: '', name: '' },
    join: { title: '', intro: '', formHeading: '', formBody: '' },
  }
}

export function readContent(): SiteContent {
  try {
    const raw = fs.readFileSync(contentPath, 'utf8')
    return JSON.parse(raw) as SiteContent
  } catch {
    return getDefaultContent()
  }
}

export function writeContent(content: SiteContent) {
  fs.mkdirSync(path.dirname(contentPath), { recursive: true })
  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2))
}
