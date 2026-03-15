import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Contact</div>
          <h2 className="section-title">
            Let's work <span className="gradient-text">together</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.8, margin: '1.25rem 0 2.5rem' }}>
            I'm currently looking for internship opportunities in web development, AI/ML, and data analysis. If you have a cool project or a role that might be a good fit, feel free to say hi!
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a
              href="mailto:sahebkumarghosh0452@gmail.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
                padding: '1rem 2.25rem', borderRadius: '999px',
                background: 'var(--gradient-hero)',
                color: '#fff', fontWeight: 700, fontSize: '1rem',
                transition: 'opacity 0.2s, transform 0.2s', textDecoration: 'none',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.85'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              📧 Send me an Email
            </a>
          </div>

          {/* Social links row */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {[
              { label: 'LinkedIn', href: 'https://www.linkedin.com/in/saheb-ghosh-96564b374/', emoji: '🔗' },
              { label: 'GitHub', href: 'https://github.com/sahebkumarghosh0452-lab', emoji: '🐙' },
              { label: 'Email', href: 'mailto:sahebkumarghosh0452@gmail.com', emoji: '📬' },
            ].map(s => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="glass-card"
                style={{
                  padding: '0.85rem 1.75rem',
                  display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                  textDecoration: 'none', color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-mono)', fontSize: '0.85rem',
                  borderRadius: '999px',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-violet)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                {s.emoji} {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
