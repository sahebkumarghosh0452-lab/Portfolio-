import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handler = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      })
    }
    window.addEventListener('mousemove', handler)
    return () => window.removeEventListener('mousemove', handler)
  }, [])

  return (
    <section id="hero" style={{
      background: 'var(--bg)',
      paddingTop: 90,
      paddingBottom: 0,
      position: 'relative',
      overflow: 'hidden',
      minHeight: '72vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
    }}>



      {/* ── FRONT layer: title with difference blend makes it white over black bg and inverted over photo ── */}
      <div className="container" style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-start',
        paddingTop: 90,
        zIndex: 3, pointerEvents: 'none',
      }}>
        <h1 className="hero-title" style={{
          color: '#ffffff',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          WebkitTextStroke: '1px rgba(255,255,255,0.2)',
        }}>
          CREATIVE<br />DEVELOPER
        </h1>
      </div>

      {/* ── Bottom meta bar ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '14px 48px',
        borderTop: '1px solid var(--border)',
        zIndex: 4, pointerEvents: 'none',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em' }}>
          / WEB DEV &nbsp;·&nbsp; / AI &amp; ML
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 28, height: 1, background: 'var(--muted)', display: 'block' }} />
          SCROLL DOWN
        </span>
      </div>

    </section>
  )
}
