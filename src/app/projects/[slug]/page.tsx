import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import FooterRow from '@/components/FooterRow'
import Badge from '@/components/Badge'
import { projects, getProjectBySlug } from '@/lib/projects'
import { projectCards } from '@/lib/projectCards'

type Params = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const p = getProjectBySlug(params.slug)
  return p ? { title: p.title, description: p.description } : {}
}

const eyebrow: React.CSSProperties = { margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '.22em', textTransform: 'uppercase' }
const display = 'var(--font-display), Georgia, serif'

export default function ProjectPage({ params }: Params) {
  const p = getProjectBySlug(params.slug)
  if (!p) notFound()
  const card = projectCards[p.slug]
  const list = projects
  const i = list.indexOf(p)
  const next = list[(i + 1) % list.length]
  const compare = [p.compareImages, p.secondaryCompareImages].filter(Boolean) as { before: string; after: string }[]
  const skip = new Set(compare.flatMap((c) => [c.before, c.after]))
  const gallery = p.images.filter((src) => !skip.has(src))

  return (
    <>
      <header className="wine" style={{ position: 'relative', padding: '28px clamp(20px, 5vw, 72px) 110px' }}>
        <Nav current="projects" />
        <div style={{ maxWidth: 1296, margin: '70px auto 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))', gap: 64, alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <a href="/projects" className="lk" data-hero-in style={{ fontSize: 15, fontWeight: 700 }}>← All projects</a>
            <p data-hero-in style={{ ...eyebrow, color: 'var(--rose-text)' }}>{card?.tag ?? p.subtitle} · {card?.year ?? p.location}</p>
            <h1 data-hero-in style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(52px, 6.6vw, 100px)', lineHeight: 0.96 }}>{p.title.toUpperCase()}</h1>
            <p data-hero-in style={{ margin: 0, maxWidth: 540, fontSize: 20, lineHeight: 1.55, fontWeight: 300 }}>{p.description}</p>
          </div>
          <div data-shield style={{ position: 'relative', justifySelf: 'center', width: 'min(100%, 480px)', aspectRatio: '11 / 12.6' }}>
            <div style={{ position: 'absolute', inset: 0, background: '#f6dcc4', clipPath: 'url(#shield)' }} />
            <div style={{ position: 'absolute', inset: 6, clipPath: 'url(#shield)', overflow: 'hidden', background: '#3f0613' }}>
              <img data-par src={card?.cover ?? p.images[0]} alt={p.title} style={{ width: '100%', height: '112%', objectFit: 'cover', display: 'block', marginTop: '-6%' }} />
            </div>
          </div>
        </div>
      </header>

      <section className="wine2" style={{ padding: '90px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px 72px' }}>
          {p.stats.map((s) => (
            <div key={s.label} data-rise style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 200, textAlign: 'center' }}>
              <Badge size={150}><span data-count style={{ fontSize: s.value.length > 6 ? 22 : 34 }}>{s.value}</span></Badge>
              <span style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.35 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="cream" style={{ color: 'var(--ink)', padding: '120px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: 64 }}>
          <div data-rise style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p style={{ ...eyebrow, color: '#9a3a5a' }}>The story</p>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(40px, 4.6vw, 66px)', lineHeight: 1.02 }}>{p.headline.toUpperCase()}</h2>
            <blockquote style={{ margin: '12px 0 0', padding: '24px 28px', borderRadius: 22, background: 'rgba(255,250,236,.7)', border: '1px solid rgba(90,15,36,.14)', fontFamily: display, fontSize: 23, lineHeight: 1.4 }}>{p.impactNote}</blockquote>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {p.body.map((para, n) => (
              <p key={para.slice(0, 30)} data-rise style={{ margin: 0, fontSize: n === 0 ? 22 : 18, fontWeight: n === 0 ? 500 : 400, lineHeight: n === 0 ? 1.55 : 1.7 }}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {compare.length > 0 && (
        <section className="wine" style={{ padding: '110px clamp(20px, 5vw, 72px)' }}>
          <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 48 }}>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1 }}>BEFORE AND AFTER</h2>
            {compare.map((c) => (
              <div key={c.before} data-rise style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 18 }}>
                {([['Before', c.before], ['After', c.after]] as const).map(([label, src]) => (
                  <figure key={label} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div className="duo" style={{ aspectRatio: '3 / 4', clipPath: 'url(#arch)' }}><img src={src} alt={`${p.title}, ${label.toLowerCase()}`} /></div>
                    <figcaption style={{ fontFamily: display, fontSize: 24, textAlign: 'center' }}>{label}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="wine2" style={{ padding: '110px 0' }}>
          <div style={{ maxWidth: 1296, margin: '0 auto 40px', padding: '0 clamp(20px, 5vw, 72px)', display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap' }}>
            <h2 style={{ margin: 0, fontFamily: display, fontWeight: 400, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 1 }}>FROM THE DAY</h2>
            <p style={{ margin: 0, fontSize: 15, opacity: 0.8 }}>Scroll sideways →</p>
          </div>
          <div className="gallery">
            {gallery.map((src, n) => (
              <div key={src} className={`duo gallery-item ${n % 3 === 0 ? 'wide' : ''}`}><img src={src} alt={`${p.title}, photo ${n + 1}`} loading="lazy" /></div>
            ))}
          </div>
        </section>
      )}

      <section className="cream" style={{ color: 'var(--ink)', padding: '100px clamp(20px, 5vw, 72px)' }}>
        <div style={{ maxWidth: 1296, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 32, justifyContent: 'space-between', alignItems: 'center' }}>
          <div data-rise style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 560 }}>
            {p.slug === 'ramadhan' ? (
              <>
                <p style={{ ...eyebrow, color: '#9a3a5a' }}>This year</p>
                <p style={{ margin: 0, fontFamily: display, fontSize: 'clamp(32px, 3.8vw, 50px)', lineHeight: 1.05 }}>LRP ’27 is running now, and it’s our biggest yet.</p>
                <a className="btn btn-w" href="/ramadhan-project" style={{ alignSelf: 'flex-start', background: 'var(--ink)', color: 'var(--cream)', padding: '16px 30px', borderRadius: 999, fontWeight: 700, minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>See LRP ’27</a>
              </>
            ) : (
              <>
                <p style={{ ...eyebrow, color: '#9a3a5a' }}>Be part of the next one</p>
                <a className="btn btn-w" href="/get-involved/volunteer" style={{ alignSelf: 'flex-start', background: 'var(--ink)', color: 'var(--cream)', padding: '16px 30px', borderRadius: 999, fontWeight: 700, minHeight: 52, display: 'inline-flex', alignItems: 'center' }}>Volunteer with us</a>
              </>
            )}
          </div>
          <a href={`/projects/${next.slug}`} className="btn" data-rise style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'right' }}>
            <span style={{ ...eyebrow, color: '#9a3a5a' }}>Next project →</span>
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
