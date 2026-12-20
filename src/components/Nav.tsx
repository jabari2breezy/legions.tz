type Page = 'home' | 'about' | 'lrp' | 'projects' | 'form'

const linkBase: React.CSSProperties = {}
const current: React.CSSProperties = { opacity: 1, textDecoration: 'underline', textUnderlineOffset: '6px' }

export default function Nav({ current: page }: { current: Page }) {
  const onHome = page === 'home'
  const giveHref = onHome || page === 'lrp' ? '#give' : '/#give'
  return (
    <nav aria-label="Main" className="site-nav">
      <a href="/" className="btn nav-brand">
        <img src="/images/mark-cream.png" alt="" width={46} height={43} />
        <span>LEGIONS</span>
      </a>
      <div className="nav-links">
        <a className="lk hide-sm" href="/about" aria-current={page === 'about' ? 'page' : undefined} style={page === 'about' ? current : linkBase}>Who we are</a>
        <a className="lk hide-sm" href="/projects" aria-current={page === 'projects' ? 'page' : undefined} style={page === 'projects' ? current : linkBase}>Projects</a>
        <a className="lk hide-sm" href="/ramadhan-project" aria-current={page === 'lrp' ? 'page' : undefined} style={page === 'lrp' ? current : linkBase}>Ramadhan Project</a>
        <a className="lk hide-sm" href={onHome ? '#involved' : '/#involved'}>Get involved</a>
        <a className="btn btn-c nav-donate" href={giveHref}>Donate</a>
        <details className="nav-menu">
          <summary aria-label="Menu"><span /><span /></summary>
          <div className="nav-sheet">
            <a href="/about">Who we are</a>
            <a href="/projects">Projects</a>
            <a href="/ramadhan-project">Ramadhan Project</a>
            <a href={onHome ? '#involved' : '/#involved'}>Get involved</a>
            <a href="/get-involved/volunteer">Volunteer</a>
          </div>
        </details>
      </div>
    </nav>
  )
}
