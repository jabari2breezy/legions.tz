import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'
import Badge from '@/components/Badge'
import { lrpProjects, getLrpProject } from '@/lib/lrp'

type Params = { params: { project: string } }

export function generateStaticParams() {
  return lrpProjects.map((p) => ({ project: p.slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const p = getLrpProject(params.project)
  return p ? { title: `${p.title} · Ramadhan Project ’27`, description: p.summary } : {}
}

const eyebrow: React.CSSProperties = { margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase' }
const display = 'var(--font-display), Georgia, serif'
const pill: React.CSSProperties = { padding: '16px 30px', borderRadius: 999, fontWeight: 700, fontSize: 16, minHeight: 52, display: 'inline-flex', alignItems: 'center' }

export default function LrpProjectPage({ params }: Params) {
  const p = getLrpProject(params.project)
  if (!p) notFound()
  const i = lrpProjects.indexOf(p)
  const next = lrpProjects[(i + 1) % lrpProjects.length]
  const funded = p.goal === 'Fully funded'

  return (
    <>
      <header className="wine" style={{ position: 'relative', padding: '28px clamp(20px, 5vw, 72px) 110px', overflow: 'hidden' }}>
        <Nav current="lrp" />
        <span aria-hidden="true" style={{ position: 'absolute', right: '-2vw', bottom: -40, fontFamily: display, fontSize: 'clamp(220px, 30vw, 460px)', lineHeight: 1, color: '#e9a9bd', opacity: 0.1 }}>{p.number}</span>
        <div style={{ position: 'relative', maxWidth: 1296, margin: '70px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 64, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <a href="/ramadhan-project" className="lk" data-hero-in style={{ fontSize: 15, fontWeight: 700 }}>← Ramadhan Project ’27</a>
            <p data-hero-in style={{ ...eyebrow, color: 'var(--rose-text)' }}>Project {p.number}{p.partner ? ` · ${p.partner}` : ''}</p>
            <h1 data-hero-in style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(56px, 7vw, 108px)', lineHeight: 0.95 }}>{p.title.toUpperCase()}</h1>
            <p data-hero-in style={{ margin: 0, maxWidth: 540, fontSize: 21, lineHeight: 1.55, fontWeight: 300 }}>{p.summary}</p>
            <div data-hero-in style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
              {funded ? (
                <span style={{ ...pill, background: 'var(--rose)', color: 'var(--ink)' }}>Fully funded</span>
              ) : (
                <a className="btn btn-c" href="/ramadhan-project#give" style={{ ...pill, background: 'var(--cream)', color: 'var(--ink)' }}>Give to this project</a>
              )}
              {!funded && <span style={{ fontWeight: 700 }}>Goal: {p.goal}</span>}
            </div>
          </div>
          <div data-shield style={{ position: 'relative', justifySelf: 'center', width: 'min(100%, 480px)', aspectRatio: '11 / 12.6' }}>
            <div style={{ position: 'absolute', inset: 0, background: '#f6dcc4', clipPath: 'url(#shield)' }} />
            <div className="duo" style={{ position: 'absolute', inset: 6, clipPath: 'url(#shield)' }}>
              <img data-par src={p.cover} alt={`${p.title}`} style={{ height: '112%', marginTop: '-6%' }} />
            </div>
          </div>
        </div>
      </header>

      <section className="wine2" style={{ padding: '90px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px 80px' }}>
          {p.stats.map((s) => (
            <div key={s.label} data-rise style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 210, textAlign: 'center' }}>
              <Badge size={150}><span data-count style={{ fontSize: s.value.length > 5 ? 26 : 36 }}>{s.value}</span></Badge>
              <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cream" style={{ color: 'var(--ink)', padding: '120px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 90 }}>
          {p.sections.map((s, n) => (
            <div key={s.heading} className="story-row" data-rise>
              <p style={{ ...eyebrow, color: '#9a3a5a' }}>{String(n + 1).padStart(2, '0')}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(38px, 4.4vw, 62px)', lineHeight: 1.02 }}>{s.heading.toUpperCase()}</h2>
                {s.body.map((para) => (
                  <p key={para.slice(0, 30)} style={{ margin: 0, fontSize: 19, lineHeight: 1.7, maxWidth: 720 }}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {p.steps && (
        <section className="wine" style={{ padding: '120px clamp(20px, 5vw, 72px)' }}>
          <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 56 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <p style={{ ...eyebrow, color: 'var(--rose-text)' }}>The workshop</p>
              <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(42px, 5vw, 76px)', lineHeight: 1 }}>HOW THE DAY RUNS</h2>
            </div>
            <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: 22 }}>
              {p.steps.map((s, n) => (
                <li key={s.title} data-rise style={{ background: '#f3eee6', color: 'var(--ink)', borderRadius: 26, padding: 30, display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <span style={{ fontFamily: display, fontSize: 52, lineHeight: 1, color: '#9a3a5a' }}>{n + 1}</span>
                  <h3 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 28 }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: 1.6 }}>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {p.gallery.length > 1 && (
        <section className="wine2" style={{ padding: '110px 0' }}>
          <div style={{ maxWidth: 1296, margin: '0 auto 40px', padding: '0 clamp(20px, 5vw, 72px)', display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(42px, 5vw, 76px)', lineHeight: 1 }}>FROM THE DAY</h2>
            <p style={{ margin: 0, fontSize: 15, opacity: 0.8 }}>Scroll sideways →</p>
          </div>
          <div className="gallery">
            {p.gallery.map((src, n) => (
              <div key={src} className={`duo gallery-item ${n % 3 === 0 ? 'wide' : ''}`}><img src={src} alt={`${p.title}, photo ${n + 1}`} loading="lazy" /></div>
            ))}
          </div>
        </section>
      )}

      <section className="cream" style={{ color: 'var(--ink)', padding: '100px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'center' }}>
          <div data-rise style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 560 }}>
            <p style={{ ...eyebrow, color: '#9a3a5a' }}>Part of LRP ’27</p>
            <p style={{ margin: 0, fontFamily: display, fontSize: 'clamp(32px, 3.8vw, 50px)', lineHeight: 1.05 }}>Five projects, one month, 25.5 million shillings.</p>
            <a className="btn btn-w" href="/ramadhan-project#give" style={{ ...pill, alignSelf: 'flex-start', background: 'var(--ink)', color: 'var(--cream)' }}>Give to LRP ’27</a>
          </div>
          <a href={`/ramadhan-project/${next.slug}`} className="btn" data-rise style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'right' }}>
            <span style={{ ...eyebrow, color: '#9a3a5a' }}>Project {next.number} →</span>
            <span style={{ fontFamily: display, fontSize: 'clamp(30px, 3.4vw, 48px)', lineHeight: 1.05 }}>{next.title}</span>
          </a>
        </div>
      </section>

      <footer className="wine" style={{ padding: '10px clamp(20px, 5vw, 72px) 48px' }}>
        <FooterRow />
      </footer>
    </>
  )
}
