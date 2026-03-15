import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about">
      {/* Top counter bar */}
      <div className="about-top-bar">
        <span className="section-counter">2/5</span>
        <span>FOR ME</span>
        <span>DSGN/2</span>
      </div>

      <div className="about-center">
        {/* Photo */}
        <motion.div
          className="about-photo"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative' }}
        >
          <img
            src="/saheb.jpg"
            alt="Saheb Kumar Ghosh"
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          />
        </motion.div>

        {/* Hello text */}
        <motion.div
          className="about-hello"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          HELLO!<br />I'M SAHEB KUMAR GHOSH
        </motion.div>

        {/* Divider */}
        <div className="hr" style={{ margin: '0 0 40px', width: '100%' }} />

        {/* Experience body */}
        <div className="about-body">
          <div className="about-exp-label">
            MY EXPERIENCE
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="7" y1="7" x2="17" y2="17" /><polyline points="17 7 17 17 7 17" />
            </svg>
          </div>
          <motion.p
            className="about-exp-text"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            A B.TECH CSE STUDENT AT IIIT RANCHI WITH<br />
            EXPERIENCE IN BUILDING FULL-STACK APPS,<br />
            HACKATHON PROJECTS, AND DATA-DRIVEN TOOLS<br />
            FOR REAL-WORLD IMPACT.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
