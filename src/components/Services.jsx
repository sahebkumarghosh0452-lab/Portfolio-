import { motion } from 'framer-motion'

export default function Services() {
  return (
    <section id="services">
      {/* Big philosophy quote (like "IT'S NOT JUST A PROFESSION") */}
      <motion.div
        className="services-quote"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        IT'S NOT JUST A PROFESSION —{' '}
        <span className="highlight">IT'S A WAY OF THINKING.</span>
      </motion.div>

      {/* Photos grid + text (MY LIFESTYLE section) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'start', maxWidth: 1100, margin: '0 auto' }}>

        {/* Left: two photos */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, alignItems: 'end' }}>
          <motion.div
            className="lifestyle-photo"
            style={{ aspectRatio: '3/4', marginTop: 60 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <img
              src="/saheb.jpg"
              alt="Saheb Kumar Ghosh"
            />
          </motion.div>
          <motion.div
            className="lifestyle-photo"
            style={{ aspectRatio: '3/4' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&q=80&auto=format&fit=crop&grayscale"
              alt="Coding setup"
            />
          </motion.div>
        </div>

        {/* Right: text + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          style={{ paddingTop: 80 }}
        >
          <div className="lifestyle-label">
            MY LIFESTYLE
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" />
            </svg>
          </div>

          <p className="lifestyle-text" style={{ textAlign: 'left', marginBottom: 40 }}>
            I LOOK FOR SOLUTIONS EVERYWHERE: IN DATA STRUCTURES, IN ARCHITECTURE OF SYSTEMS, IN PATTERNS OF DAILY PROBLEMS. IT'S NOT JUST CODING — IT'S A WAY OF SEEING THE WORLD.
          </p>
          <p className="lifestyle-text" style={{ textAlign: 'left', marginBottom: 60, color: 'var(--muted)' }}>
            EVERY PROJECT FOR ME IS MORE THAN A TASK. IT'S A PROBLEM THAT I HELP SOLVE THROUGH CLEAN, PURPOSEFUL CODE. I BELIEVE THAT GOOD SOFTWARE IS NOT JUST ABOUT SYNTAX, BUT ABOUT THE IMPACT IT CREATES.
          </p>

          <a href="mailto:sahebkumarghosh0452@gmail.com" className="lifestyle-cta">
            LETS CONNECT
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
