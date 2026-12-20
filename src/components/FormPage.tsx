import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'
import SignupForm from '@/components/SignupForm'

type Props = {
  eyebrow: string
  title: string
  intro: string
  form: { type: 'interest' | 'volunteer'; source: string; heading: string; description: string; submitLabel: string }
}

/** Shared layout for the volunteer and join signup pages. */
export default function FormPage({ eyebrow, title, intro, form }: Props) {
  return (
    <>
      <header className="wine" style={{ padding: '28px clamp(20px, 5vw, 72px) 120px' }}>
        <Nav current="form" />
        <div style={{ maxWidth: 1296, margin: '80px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 64, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
            <p data-hero-in style={{ margin: 0, fontSize: 14, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase', color: 'var(--rose-text)' }}>{eyebrow}</p>
            <h1 data-hero-in style={{ margin: 0, fontFamily: 'var(--font-display), Georgia, serif', fontWeight: 400, fontSize: 'clamp(48px, 6vw, 88px)', lineHeight: 1 }}>{title.toUpperCase()}</h1>
            <p data-hero-in style={{ margin: 0, maxWidth: 520, fontSize: 19, lineHeight: 1.6, fontWeight: 300 }}>{intro}</p>
          </div>
          <div data-hero-in>
            <SignupForm {...form} />
          </div>
        </div>
      </header>
      <footer className="wine2" style={{ padding: '10px clamp(20px, 5vw, 72px) 48px' }}>
        <FooterRow />
      </footer>
    </>
  )
}
