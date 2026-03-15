import { useEffect, useRef, useState } from 'react'

const WORDS = [
  'WEB DEV', 'MERN', 'API', 'REACT', 'NODE', 'PYTHON', 'C++',
  'HACKATHON', 'GDG', 'AI', 'ML', 'DATA', 'IIIT', 'CSE',
  'RANCHI', 'BUILD', 'CODE', 'FINANCE', 'DESIGN', 'GITHUB',
]

export default function PhysicsWords() {
  const containerRef = useRef(null)
  const particles = useRef([])
  const mouse = useRef({ x: -9999, y: -9999 })
  const rafRef = useRef(null)
  const [triggered, setTriggered] = useState(false)

  // Observe when section enters viewport → start physics
  useEffect(() => {
    const section = containerRef.current?.parentElement
    if (!section) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.intersectionRatio >= 0.6) setTriggered(true) },
      { threshold: 0.6 }
    )
    obs.observe(section)
    return () => obs.disconnect()
  }, [])

  // Spawn words and run simulation when triggered
  useEffect(() => {
    if (!triggered) return
    const container = containerRef.current
    if (!container) return

    const W = container.offsetWidth
    const H = container.offsetHeight

    // Create word elements with initial "resting" grid positions
    const cols = Math.ceil(Math.sqrt(WORDS.length))
    const els = WORDS.map((word, i) => {
      const el = document.createElement('div')
      el.textContent = word
      const size = (Math.random() * 1.5 + 1.5)
      el.style.cssText = `
        position:absolute;
        font-family:var(--font-display);
        font-weight:900;
        font-size:${size}rem;
        text-transform:uppercase;
        letter-spacing:-0.03em;
        color:rgba(255,255,255,${0.4 + Math.random() * 0.6});
        pointer-events:none;
        user-select:none;
        white-space:nowrap;
        will-change:transform;
        transition:color 0.3s;
      `
      container.appendChild(el)

      // Start positions: laid out in a grid near the top centre
      const col = i % cols
      const row = Math.floor(i / cols)
      const startX = (W * 0.1) + (col / cols) * W * 0.8
      const startY = (H * 0.05) + row * 90

      return {
        el,
        x: startX,
        y: startY,
        vx: 0,
        vy: 0,
        r: (Math.random() - 0.5) * 8,
        vr: 0,
        w: 0, h: 0,
        falling: false,
      }
    })

    // Measure sizes
    requestAnimationFrame(() => {
      els.forEach(p => {
        const rect = p.el.getBoundingClientRect()
        p.w = rect.width || 120
        p.h = rect.height || 50
        // Draw initial positions
        p.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.r}deg)`
      })

      // After 0.6s, unlock gravity for all
      setTimeout(() => {
        els.forEach(p => { p.falling = true })
      }, 600)

      particles.current = els
    })

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    container.addEventListener('mousemove', onMouseMove)

    const animate = () => {
      const ps = particles.current
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i]
        if (!p.falling) continue

        const mx = mouse.current.x
        const my = mouse.current.y
        const dx = p.x - mx
        const dy = p.y - my
        const dist = Math.sqrt(dx * dx + dy * dy)

        // Mouse repulsion
        if (dist < 150 && dist > 0) {
          const force = ((150 - dist) / 150) * 8
          p.vx += (dx / dist) * force
          p.vy += (dy / dist) * force
          p.vr += (Math.random() - 0.5) * 5
          p.el.style.color = 'rgba(255,255,255,1)'
        } else {
          p.el.style.color = 'rgba(255,255,255,0.65)'
        }

        // Gravity
        p.vy += 0.35

        // Damping
        p.vx *= 0.96
        p.vy *= 0.96
        p.vr *= 0.93

        p.x += p.vx
        p.y += p.vy
        p.r += p.vr

        // Floor
        const floor = H - p.h - 4
        if (p.y > floor) {
          p.y = floor
          p.vy *= -0.28
          p.vr *= 0.4
          if (Math.abs(p.vy) < 0.8) p.vy = 0
        }

        // Side walls
        if (p.x < 4) { p.x = 4; p.vx *= -0.5 }
        if (p.x > W - p.w - 4) { p.x = W - p.w - 4; p.vx *= -0.5 }

        p.el.style.transform = `translate(${p.x}px,${p.y}px) rotate(${p.r}deg)`
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(rafRef.current)
      container.removeEventListener('mousemove', onMouseMove)
      els.forEach(p => p.el.remove())
      particles.current = []
    }
  }, [triggered])

  return (
    <section style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Header bar */}
      <div style={{
        position: 'absolute', top: 24, left: 48, right: 48,
        display: 'flex', justifyContent: 'space-between', zIndex: 10,
        pointerEvents: 'none',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--muted)' }}>
          {triggered ? 'INTERACT →' : 'SCROLL TO ACTIVATE'}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textTransform: 'uppercase', color: 'var(--muted)' }}>
          SKILLS & STACK
        </span>
      </div>

      {/* Canvas / word container */}
      <div
        ref={containerRef}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
        }}
      />

      {/* Instruction overlay when not triggered */}
      {!triggered && (
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--muted)',
            textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'center',
          }}>
            SCROLL INTO VIEW<br />TO UNLEASH THE WORDS
          </p>
        </div>
      )}


    </section>
  )
}
