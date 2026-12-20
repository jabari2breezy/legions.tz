import type { Metadata } from 'next'
import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'
import Badge from '@/components/Badge'
import { projects } from '@/lib/projects'
import { projectCards } from '@/lib/projectCards'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Every Legions project: food drives, Ujasiri House, beach cleanups, tree planting and AMSEN visits.',
}

const eyebrow: React.CSSProperties = { margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase' }
const display = 'var(--font-display), Georgia, serif'

export default function ProjectsPage() {
  const others = projects.filter((p) => p.slug !== 'ramadhan')
  const ramadhan = projects.find((p) => p.slug === 'ramadhan')!
  return (
    <>
      <header className="wine" style={{ position: 'relative', padding: '28px clamp(20px, 5vw, 72px) 120px' }}>
        <Nav current="projects" />
        <div style={{ maxWidth: 1296, margin: '90px auto 0', display: 'flex', flexDirection: 'column', gap: 26 }}>
          <p data-hero-in style={{ ...eyebrow, color: 'var(--rose-text)' }}>What we do</p>
          <h1 data-hero-in style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(56px, 8vw, 128px)', lineHeight: 0.95 }}>EVERY PROJECT,<br />SINCE 2022</h1>
          <p data-hero-in style={{ margin: 0, maxWidth: 620, fontSize: 20, lineHeight: 1.55, fontWeight: 300 }}>Feeding families, restoring coastlines, planting trees, and building what a neighborhood can keep. A project is not finished until the work is visible.</p>
        </div>
      </header>

      {/* The highlight: this year's Ramadhan Project */}
      <section className="wine2" style={{ position: 'relative', padding: '110px clamp(20px, 5vw, 72px)', overflow: 'hidden' }}>
        <span aria-hidden="true" style={{ position: 'absolute', right: -30, top: -50, fontFamily: 'var(--font-arabic), serif', fontSize: 320, lineHeight: 1, color: '#e9a9bd', opacity: 0.16 }}>رمضان</span>
        <div style={{ position: 'relative', maxWidth: 1296, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 72, alignItems: 'center' }}>
          <a href="/ramadhan-project" className="btn" data-rise style={{ position: 'relative', justifySelf: 'center', width: 'min(100%, 480px)', aspectRatio: '11 / 12.6', display: 'block' }}>
            <div style={{ position: 'absolute', inset: 0, background: '#f6dcc4', clipPath: 'url(#shield)' }} />
            <div style={{ position: 'absolute', inset: 6, clipPath: 'url(#shield)', overflow: 'hidden', background: '#3f0613' }}>
              <img data-par src="/images/hero.jpg" alt="Families, volunteers and children during the Ramadhan Project" style={{ width: '100%', height: '112%', objectFit: 'cover', display: 'block', marginTop: '-6%' }} />
            </div>
          </a>
          <div data-rise style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p style={{ ...eyebrow, color: 'var(--rose-text)' }}>Our flagship · Now running · LRP ’27</p>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(46px, 5.6vw, 84px)', lineHeight: 0.98 }}>THE RAMADHAN<br />PROJECT</h2>
            <p style={{ margin: 0, fontSize: 20, lineHeight: 1.55, fontWeight: 300 }}>Running since 2024, it returns for its <strong style={{ fontWeight: 700 }}>fourth</strong> year, and it’s our <strong style={{ fontWeight: 700 }}>biggest</strong> yet: five projects for families, orphans and schoolchildren this Ramadhan.</p>
            <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'center' }}>
              {ramadhan.stats.slice(0, 3).map((s) => (
                <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 140 }}>
                  <span data-count style={{ fontFamily: display, fontSize: 40, color: 'var(--rose-text)' }}>{s.value}</span>
                  <span style={{ fontSize: 14, lineHeight: 1.4, maxWidth: 170 }}>{s.label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a className="btn btn-c" href="/ramadhan-project" style={{ background: 'var(--cream)', color: 'var(--ink)', padding: '16px 30px', borderRadius: 999, fontWeight: 700, fontSize: 16, minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>See LRP ’27</a>
              <a className="btn btn-o" href="/projects/ramadhan" style={{ border: '1.5px solid var(--cream)', padding: '16px 30px', borderRadius: 999, fontWeight: 700, fontSize: 16, minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>Past seasons</a>
            </div>
          </div>
        </div>
      </section>

      {/* Everything else */}
      <section className="cream" style={{ color: 'var(--ink)', padding: '120px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto' }}>
          <div data-rise style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 32, flexWrap: 'wrap', marginBottom: 64 }}>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(44px, 5.4vw, 78px)', lineHeight: 1 }}>MORE OF<br />THE WORK</h2>
            <p style={{ margin: 0, maxWidth: 420, fontSize: 18, lineHeight: 1.6 }}>Each project has its own story, its numbers and its photos. Pick one to read more.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {others.map((p, i) => {
              const c = projectCards[p.slug]
              return (
                <a key={p.slug} href={`/projects/${p.slug}`} data-rise className="card proj-row" style={{ textDecoration: 'none' }}>
                  <div style={{ aspectRatio: '4 / 3', clipPath: 'url(#arch)', overflow: 'hidden', background: '#4a0714' }}>
                    <img src={c.cover} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <p style={{ ...eyebrow, fontSize: 12, color: '#9a3a5a' }}>{String(i + 1).padStart(2, '0')} · {c.tag} · {c.year}</p>
                    <h3 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(32px, 3.6vw, 52px)', lineHeight: 1.02 }}>{p.title}</h3>
                    <p style={{ margin: 0, fontSize: 18, lineHeight: 1.55, maxWidth: 560 }}>{p.description}</p>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center', flexWrap: 'wrap', marginTop: 6 }}>
                      <Badge size={92}><span style={{ fontSize: p.stats[0].value.length > 5 ? 15 : 20 }}>{p.stats[0].value}</span></Badge>
                      <span style={{ fontSize: 15, fontWeight: 700, maxWidth: 200 }}>{p.stats[0].label}</span>
                    </div>
                  </div>
                  <span className="proj-arrow" aria-hidden="true">→</span>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="wine" style={{ padding: '100px clamp(20px, 5vw, 72px) 48px', textAlign: 'center' }}>
        <p data-rise style={{ margin: 0, fontFamily: display, fontSize: 'clamp(44px, 6vw, 84px)', lineHeight: 1 }}>THE NEXT ONE<br />NEEDS YOU</p>
        <a className="btn btn-c" href="/get-involved/volunteer" style={{ marginTop: 36, background: 'var(--cream)', color: 'var(--ink)', padding: '16px 30px', borderRadius: 999, fontWeight: 700, fontSize: 16, minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>Volunteer with us</a>
        <FooterRow />
      </footer>
    </>
  )
}
