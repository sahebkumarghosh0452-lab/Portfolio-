import { useEffect, useRef } from 'react'

const WORDS = ['WEB DEV', 'AI/ML', 'RANCHI', 'IIIT', 'CODE', 'BUILD', 'HACK', 'API', 'REACT', 'NODE.JS', 'DATA', 'THINK']

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })
  const wordIdx = useRef(0)
  const lastX = useRef(0)
  const lastY = useRef(0)

  useEffect(() => {
    const dot = dotRef.current
    const ringEl = ringRef.current
    const label = labelRef.current
    if (!dot || !ringEl || !label) return

    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }

      // Speed-based word spawn
      const dx = e.clientX - lastX.current
      const dy = e.clientY - lastY.current
      const speed = Math.sqrt(dx * dx + dy * dy)
      if (speed > 20) {
        wordIdx.current = (wordIdx.current + 1) % WORDS.length
        label.textContent = WORDS[wordIdx.current]
        label.style.opacity = '1'
        clearTimeout(label._timeout)
        label._timeout = setTimeout(() => { label.style.opacity = '0' }, 800)
      }
      lastX.current = e.clientX
      lastY.current = e.clientY
    }

    const onEnter = () => ringEl.classList.add('hovered')
    const onLeave = () => ringEl.classList.remove('hovered')

    let raf
    const lerp = (a, b, t) => a + (b - a) * t
    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12)
      ringEl.style.left = ring.current.x + 'px'
      ringEl.style.top = ring.current.y + 'px'
      dot.style.left = mouse.current.x + 'px'
      dot.style.top = mouse.current.y + 'px'
      // word label follows dot
      label.style.left = (mouse.current.x + 14) + 'px'
      label.style.top = (mouse.current.y + 14) + 'px'
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    document.addEventListener('mousemove', onMove)
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot" ref={dotRef} />
      <div id="cursor-ring" ref={ringRef} />
      <div
        ref={labelRef}
        style={{
          position: 'fixed', top: 0, left: 0, zIndex: 9997,
          fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700,
          textTransform: 'uppercase', letterSpacing: '0.08em',
          color: '#fff', opacity: 0, pointerEvents: 'none',
          transition: 'opacity 0.15s', mixBlendMode: 'difference',
          background: 'rgba(0,0,0,0.6)', padding: '3px 8px',
          borderRadius: '3px', whiteSpace: 'nowrap',
        }}
      />
    </>
  )
}
