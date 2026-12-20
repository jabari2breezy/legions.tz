export default function FooterRow() {
  return (
    <div className="footer-row">
      <span className="footer-meta">
        <img src="/images/mark-cream.png" alt="" width={34} height={32} />
        Legions. Dar es Salaam, Tanzania.
      </span>
      <span className="footer-links">
        <a className="lk" href="/">Home</a>
        <a className="lk" href="/about">Who we are</a>
        <a className="lk" href="/projects">Projects</a>
        <a className="lk" href="/ramadhan-project">Ramadhan Project</a>
        <a className="lk" href="https://instagram.com/legions.tz" style={{ fontWeight: 700 }}>@legions.tz</a>
      </span>
      <span style={{ opacity: 0.8 }}>© 2026 Legions Tz. All rights reserved.</span>
    </div>
  )
}
