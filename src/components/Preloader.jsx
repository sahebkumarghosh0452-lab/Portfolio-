import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// SVG circular text ring
function RingText() {
  const text = 'THINKING OUTSIDE THE PATTERN · THINKING OUTSIDE THE PATTERN · '
  const r = 100
  const circumference = 2 * Math.PI * r

  return (
    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)' }}>
      <svg
        width="260"
        height="260"
        viewBox="0 0 260 260"
        style={{ animation: 'spinRing 12s linear infinite' }}
      >
        <defs>
          <path id="ring-path" d={`M 130,130 m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`} />
        </defs>
        <text
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            textTransform: 'uppercase',
            fill: '#555',
            letterSpacing: '0.08em'
          }}
        >
          <textPath href="#ring-path">{text}</textPath>
        </text>
        {/* Center dot */}
        <circle cx="130" cy="130" r="4" fill="#555" />
      </svg>
      <style>{`@keyframes spinRing { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

export default function Preloader() {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let current = 0
    const tick = setInterval(() => {
      const step = Math.floor(Math.random() * 8) + 3
      current = Math.min(100, current + step)
      setCount(current)
      if (current >= 100) {
        clearInterval(tick)
        setTimeout(() => setDone(true), 500)
      }
    }, 35)
    return () => clearInterval(tick)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'var(--bg)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'space-between',
            padding: '28px 48px',
          }}
        >
          {/* Top bar */}
          <div style={{
            width: '100%', display: 'flex', justifyContent: 'space-between',
            fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
            textTransform: 'uppercase', color: 'var(--muted)'
          }}>
            <span>Portfolio</span>
            <span>Saheb Kumar Ghosh</span>
          </div>

          {/* Center: spinning ring */}
          <div style={{ position: 'relative', flex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <RingText />
          </div>

          {/* Bottom: large percent CENTRE */}
          <div style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px',
          }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontWeight: 900,
              fontSize: 'clamp(4rem, 14vw, 14rem)',
              letterSpacing: '-0.06em',
              lineHeight: 1,
              color: 'var(--text)',
            }}>
              {count}%
            </div>
            <div style={{
              display: 'flex', justifyContent: 'space-between', width: '100%',
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
              textTransform: 'uppercase', color: 'var(--muted)',
            }}>
              <span>Loading...</span>
              <span>1,618</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
