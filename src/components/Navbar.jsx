const NAV_ITEMS = [
  { label: 'ABOUT ME', href: '#about' },
  { label: 'WORKS', href: '#works' },
  { label: 'SERVICES', href: '#services' },
  { label: 'CONNECT', href: '#connect' },
]

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        SAHEB<br />KUMAR GHOSH
      </a>

      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: '50%', overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.25)',
        filter: 'grayscale(100%) contrast(1.05)',
        flexShrink: 0,
      }}>
        <img
          src="/saheb.jpg"
          alt="SKG"
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>

      <div className="navbar-links">
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} className="navbar-link">
            <span className="bracket">[</span>
            <span>{item.label}</span>
            <span className="bracket">]</span>
          </a>
        ))}
      </div>

      <a href="mailto:sahebkumarghosh0452@gmail.com" className="navbar-contact">
        CONTACT ME
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
        </svg>
      </a>
    </nav>
  )
}
