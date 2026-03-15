import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <div className="section-label">Education</div>
          <h2 className="section-title">Academic Background</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card"
          style={{ padding: '2.5rem 3rem', position: 'relative', overflow: 'hidden' }}
        >
          {/* Accent bar */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0,
            width: '4px',
            background: 'var(--gradient-hero)',
            borderRadius: '4px 0 0 4px',
          }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                Indian Institute of Information Technology (IIIT) Ranchi
              </h3>
              <p style={{ color: 'var(--accent-violet)', fontWeight: 600, marginBottom: '0.4rem' }}>
                Bachelor of Technology — Computer Science and Engineering
              </p>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                Ranchi, Jharkhand, India
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className="tag" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>2nd Semester</span>
              <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginTop: '0.35rem' }}>
                Expected 2029
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
