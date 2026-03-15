import { motion } from 'framer-motion'

const SKILLS = {
  'Programming Languages': ['C++', 'JavaScript', 'Python'],
  'Web Development': ['HTML', 'CSS', 'Node.js', 'Express.js', 'React.js'],
  'Databases': ['MongoDB', 'MySQL'],
  'Tools': ['Git', 'GitHub', 'Linux', 'VS Code'],
  'Core Competencies': ['Web Dev', 'API Design', 'Data Analysis', 'AI/ML Foundations'],
  'Creative': ['Video Editing', 'Scripting', 'App Architecture'],
}

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Operating Systems',
  'Computer Networks',
  'Database Management Systems',
  'Object Oriented Programming',
]

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 50%, var(--bg-primary) 100%)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <div className="section-label" style={{ justifyContent: 'center' }}>Technical Skills</div>
          <h2 className="section-title">My Toolkit</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto', fontSize: '1.05rem' }}>
            Technologies and concepts I work with to build products people love.
          </p>
        </motion.div>

        {/* Skill Category Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
          marginBottom: '4rem',
        }}>
          {Object.entries(SKILLS).map(([cat, items], i) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="glass-card"
              style={{ padding: '1.75rem' }}
            >
              <h3 style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-violet)', marginBottom: '1.1rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {cat}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {items.map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Relevant Coursework */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="glass-card"
          style={{ padding: '2.5rem' }}
        >
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            Relevant Coursework <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.85rem', fontFamily: 'var(--font-mono)' }}>— IIIT Ranchi</span>
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {COURSEWORK.map(c => (
              <span key={c} style={{
                padding: '0.5rem 1.25rem', borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.08)',
                fontSize: '0.85rem', color: 'var(--text-secondary)',
              }}>
                {c}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
