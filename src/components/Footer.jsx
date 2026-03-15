import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Connect() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <footer id="connect">

      {/* Info Grid */}
      <div className="connect-grid">
        <div className="connect-col">
          <h4>SAY HI</h4>
          <a href="mailto:sahebkumarghosh0452@gmail.com">
            sahebkumarghosh0452<br />@gmail.com
          </a>
        </div>
        <div className="connect-col" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          {/* Portrait in footer */}
          <div style={{
            width: 'clamp(70px, 8vw, 110px)',
            height: 'clamp(70px, 8vw, 110px)',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.15)',
            filter: 'grayscale(100%) contrast(1.05)',
            marginBottom: 4,
          }}>
            <img
              src="/saheb.jpg"
              alt="Saheb Kumar Ghosh"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />
          </div>
          <h4>FIND ME ON</h4>
          <a href="https://www.linkedin.com/in/saheb-ghosh-96564b374/" target="_blank" rel="noreferrer">LINKEDIN</a>
          <a href="https://github.com/sahebkumarghosh0452-lab" target="_blank" rel="noreferrer">GITHUB</a>
        </div>
        <div className="connect-col">
          <h4>LOCAL TIME</h4>
          <p>RANCHI, INDIA (IST)</p>
          <p style={{ color: 'var(--text)' }}>{time || '--:--:--'}</p>
          <p style={{ marginTop: 20 }}>AVAILABLE FOR<br />INTERNSHIPS 2026</p>
        </div>
      </div>

      {/* Giant animated name */}
      <div style={{ overflow: 'hidden' }}>
        <motion.div
          className="connect-name"
          initial={{ y: '100%' }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          SAHEB.
        </motion.div>
      </div>
    </footer>
  )
}
