import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'

/* ─── Project Data ───────────────────────────────────────────── */
const PROJECTS = [
  {
    title: 'INCIDENT REPORTING API',
    subtitle: 'GDG RANCHI HACKS · FINALIST',
    desc: 'Real-time incident broadcast API with geolocation support and emergency dispatch routing.',
    tags: ['NODE.JS', 'GEOLOCATION', 'API'],
    bg: '#0d0e14',
    accent: '#3a3d5c',
  },
  {
    title: 'PENNYWISE',
    subtitle: 'PERSONAL FINANCE APP',
    desc: 'Finance management tool tailored for gig workers with smart categorisation.',
    tags: ['REACT', 'FULL-STACK', 'MONGODB'],
    bg: '#0d150e',
    accent: '#2d5c35',
  },
  {
    title: 'ATTENDANCE TRACKER',
    subtitle: 'IIIT RANCHI · AUTOMATION',
    desc: 'Python automation tracking 75% attendance threshold with holiday logic.',
    tags: ['PYTHON', 'SCRIPTING', 'AUTOMATION'],
    bg: '#14100d',
    accent: '#5c3a1d',
  },
  {
    title: 'COSMOS PORTFOLIO',
    subtitle: 'CREATIVE WEB DESIGN',
    desc: 'Carl Sagan–themed interactive portfolio with space parallax & star animations.',
    tags: ['HTML/CSS', 'JAVASCRIPT', 'ANIMATION'],
    bg: '#0a0d14',
    accent: '#1d2d5c',
  },
  {
    title: 'HOUSE OF GEEKS',
    subtitle: "VALENTINE'S DAY HACKATHON",
    desc: 'Creative dating profile site with geek-culture theming and playful UI.',
    tags: ['WEB DEV', 'CREATIVE', 'BRANDING'],
    bg: '#14080d',
    accent: '#5c1d35',
  },
]

/* ─── Build canvas texture (called ONCE per project) ────────── */
function buildScreenCanvas(project, idx) {
  const W = 1024, H = 576
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')

  // Solid dark gradient bg
  const grad = ctx.createLinearGradient(0, 0, W, H)
  grad.addColorStop(0, project.bg)
  grad.addColorStop(1, '#0a0a0a')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, W, H)

  // Subtle side glow
  const glow = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.1, W * 0.5, H * 0.5, H * 0.75)
  glow.addColorStop(0, project.accent + '44')
  glow.addColorStop(1, 'transparent')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)

  // Edge vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H)
  vig.addColorStop(0, 'rgba(0,0,0,0)')
  vig.addColorStop(1, 'rgba(0,0,0,0.75)')
  ctx.fillStyle = vig
  ctx.fillRect(0, 0, W, H)

  // Separator line
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'
  ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(50, 115); ctx.lineTo(W - 50, 115); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(50, H - 55); ctx.lineTo(W - 50, H - 55); ctx.stroke()

  // Tags
  ctx.font = '600 18px monospace'
  ctx.textAlign = 'left'
  let tx = 54
  project.tags.forEach(tag => {
    const tw = ctx.measureText(tag).width + 28
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'
    ctx.lineWidth = 1
    const rx = tx, ry = 60, rw = tw, rh = 30
    ctx.strokeRect(rx, ry, rw, rh)
    ctx.fillStyle = 'rgba(255,255,255,0.5)'
    ctx.fillText(tag, rx + 14, ry + 20)
    tx += tw + 12
  })

  // Subtitle
  ctx.font = '18px monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  ctx.textAlign = 'left'
  ctx.fillText(project.subtitle.toUpperCase(), 54, 146)

  // Title (word-wrap)
  ctx.font = 'bold 68px Arial'
  ctx.fillStyle = '#ffffff'
  const words = project.title.split(' ')
  let line = '', lines = []
  const maxW = W - 108
  words.forEach(w => {
    const test = line ? line + ' ' + w : w
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w }
    else line = test
  })
  lines.push(line)
  lines.forEach((l, i) => ctx.fillText(l, 54, 234 + i * 76))

  // Description
  const descY = 234 + lines.length * 76 + 22
  ctx.font = '22px monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.45)'
  // word-wrap desc
  const descWords = project.desc.split(' ')
  let dLine = '', dLines = []
  descWords.forEach(w => {
    const t = dLine ? dLine + ' ' + w : w
    if (ctx.measureText(t).width > maxW - 20 && dLine) { dLines.push(dLine); dLine = w }
    else dLine = t
  })
  dLines.push(dLine)
  dLines.forEach((l, i) => ctx.fillText(l, 54, descY + i * 32))

  // Progress dots
  const dotY = H - 30
  const dotSpacing = 22
  const dotStartX = W / 2 - (PROJECTS.length * dotSpacing) / 2
  PROJECTS.forEach((_, di) => {
    ctx.beginPath()
    ctx.arc(dotStartX + di * dotSpacing, dotY, di === idx ? 5 : 2.5, 0, Math.PI * 2)
    ctx.fillStyle = di === idx ? '#fff' : 'rgba(255,255,255,0.25)'
    ctx.fill()
  })

  // Index number (faint, bottom-right)
  ctx.font = 'bold 60px monospace'
  ctx.fillStyle = 'rgba(255,255,255,0.05)'
  ctx.textAlign = 'right'
  ctx.fillText(`0${idx + 1}`, W - 50, H - 60)

  return canvas
}

/* ─── Component ──────────────────────────────────────────────── */
export default function ProjectorRoom() {
  const mountRef = useRef(null)
  const rendererRef = useRef(null)
  const cameraRef = useRef(null)
  const sceneRef = useRef(null)
  const screenMeshRef = useRef(null)
  const texturesRef = useRef([])
  const projIdx = useRef(0)
  const mouseNorm = useRef({ x: 0, y: 0 })
  const dragRef = useRef({ active: false, startX: 0, lastX: 0, delta: 0 })
  const rafRef = useRef(null)
  const animPhaseRef = useRef('intro')   // 'intro' | 'flythrough' | 'idle'
  const animTRef = useRef(0)
  const sectionRef = useRef(null)

  const [currentProject, setCurrentProject] = useState(0)
  const [phase, setPhase] = useState('hidden')  // hidden → title → room

  /* ── Intersection: trigger when section scrolled into view ── */
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && phase === 'hidden') {
          setPhase('title')
          setTimeout(() => setPhase('room'), 1800)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(section)
    return () => obs.disconnect()
  }, [phase])

  /* ── Three.js setup ────────────────────────────────────────── */
  useEffect(() => {
    const container = mountRef.current
    if (!container) return
    const W = container.clientWidth, H = container.clientHeight

    /* Scene */
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0a0a0a')
    scene.fog = new THREE.FogExp2('#0a0a0a', 0.035)
    sceneRef.current = scene

    /* Camera — starts from behind and above projector for flythrough */
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 80)
    camera.position.set(0, 5.2, 1.5)
    camera.lookAt(0, 2, -8)
    cameraRef.current = camera

    /* Renderer */
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.outputColorSpace = THREE.SRGBColorSpace
    container.appendChild(renderer.domElement)
    rendererRef.current = renderer

    /* ── Lights ── */
    // Strong ambient so grey walls are always clearly light grey
    scene.add(new THREE.AmbientLight(0xffffff, 0.7))

    // Projector beam – strong warm spotlight aimed at screen
    const projSpot = new THREE.SpotLight(0xfff5e0, 5.5, 28, Math.PI / 7, 0.4, 1.2)
    projSpot.position.set(0, 5.5, 2)
    projSpot.target.position.set(0, 2.8, -8.5)
    projSpot.castShadow = true
    projSpot.shadow.mapSize.set(1024, 1024)
    scene.add(projSpot); scene.add(projSpot.target)

    // Soft fill light hitting the grey back wall so it shows up bright
    const backWallFill = new THREE.DirectionalLight(0xfff5e0, 1.2)
    backWallFill.position.set(0, 4, -2)
    backWallFill.target.position.set(0, 2, -10)
    scene.add(backWallFill); scene.add(backWallFill.target)

    // Bright screen emission glow
    const screenGlow = new THREE.PointLight(0xfff8e8, 3.5, 16)
    screenGlow.position.set(0, 2.8, -8)
    scene.add(screenGlow)

    /* ── Screen textures (created ONCE, static) ── */
    const textures = PROJECTS.map((p, i) => {
      const canvas = buildScreenCanvas(p, i)
      const tex = new THREE.CanvasTexture(canvas)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.generateMipmaps = false           // prevent shimmer
      tex.minFilter = THREE.LinearFilter    // prevent shimmer
      tex.magFilter = THREE.LinearFilter
      return tex
    })
    texturesRef.current = textures

    /* ── Room ── */
    const ROOM_W = 10, ROOM_H = 7, ROOM_D = 20

    // Whitish grey walls, pure black floor, dark ceiling
    const matWall = new THREE.MeshLambertMaterial({ color: 0xf5f5f5 })
    const matFloor = new THREE.MeshLambertMaterial({ color: 0x050505 })
    const matCeiling = new THREE.MeshLambertMaterial({ color: 0x1a1a1a })
    // Back wall is slightly darker grey just for corner definition
    const matBackWall = new THREE.MeshLambertMaterial({ color: 0xe0e0e0 })

    // Six separate planes for granular material control
    const hw = ROOM_W / 2, hh = ROOM_H / 2, hd = ROOM_D / 2
    const roomOriginZ = -ROOM_D / 2 + 5

    // Floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_D), matFloor)
    floor.rotation.x = -Math.PI / 2
    floor.position.set(0, 0, roomOriginZ)
    floor.receiveShadow = true
    scene.add(floor)

    // Back wall (screen wall - light grey)
    const wallBack = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_W, ROOM_H), matBackWall)
    wallBack.position.set(0, hh, roomOriginZ - hd)
    scene.add(wallBack)

    // Side walls (light grey)
    const wallLeft = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D, ROOM_H), matWall)
    wallLeft.rotation.y = Math.PI / 2
    wallLeft.position.set(-hw, hh, roomOriginZ)
    scene.add(wallLeft)

    const wallRight = new THREE.Mesh(new THREE.PlaneGeometry(ROOM_D, ROOM_H), matWall)
    wallRight.rotation.y = -Math.PI / 2
    wallRight.position.set(hw, hh, roomOriginZ)
    scene.add(wallRight)

    // Edge light strips on floor ─ left wall
    const stripGeo = new THREE.BoxGeometry(0.04, 0.04, ROOM_D - 0.5)
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
    const stripL = new THREE.Mesh(stripGeo, stripMat)
    stripL.position.set(-ROOM_W / 2 + 0.02, 0.02, -ROOM_D / 2 + 5)
    scene.add(stripL)
    // Right strip
    const stripR = stripL.clone()
    stripR.position.x = ROOM_W / 2 - 0.02
    scene.add(stripR)
    // Floor front strip
    const stripFront = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W, 0.04, 0.04), stripMat)
    stripFront.position.set(0, 0.02, 5.0)
    scene.add(stripFront)
    // Floor back strip
    const stripBack = new THREE.Mesh(new THREE.BoxGeometry(ROOM_W, 0.04, 0.04), stripMat)
    stripBack.position.set(0, 0.02, -ROOM_D + 5 + 0.3)
    scene.add(stripBack)

    /* ── Projector screen (white frame) ── */
    const SCREW = 7.5, SCREH = 4.3
    const frameMat = new THREE.MeshLambertMaterial({ color: 0xfafafa })
    const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(SCREW + 0.22, SCREH + 0.22, 0.04), frameMat)
    frameOuter.position.set(0, 2.8, -ROOM_D + 5 + 0.4)
    scene.add(frameOuter)

    // Screen surface (static texture)
    const screenMat = new THREE.MeshBasicMaterial({ map: textures[0] })
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(SCREW, SCREH), screenMat)
    screen.position.set(0, 2.8, -ROOM_D + 5 + 0.43)
    scene.add(screen)
    screenMeshRef.current = screen

    // Screen stand (2 poles)
    const poleMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1a })
      ;[-3.6, 3.6].forEach(x => {
        const pole = new THREE.Mesh(new THREE.BoxGeometry(0.05, 2.5, 0.05), poleMat)
        pole.position.set(x, 1.25, -ROOM_D + 5 + 0.38)
        scene.add(pole)
      })

    /* ── Ceiling Projector (matching reference) ── */
    // Mount cord from ceiling
    const cordMat = new THREE.MeshLambertMaterial({ color: 0x111111 })
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.2, 8), cordMat)
    cord.position.set(0, ROOM_H - 0.6, 1.5)
    scene.add(cord)

    // Projector body — wide flat box like reference
    const projBodyMat = new THREE.MeshLambertMaterial({ color: 0x111111 })
    const projBody = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.18, 0.52), projBodyMat)
    projBody.position.set(0, ROOM_H - 1.25, 1.5)
    scene.add(projBody)

    // Projector lens (front cylinder)
    const lensMat = new THREE.MeshLambertMaterial({ color: 0x222222 })
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.22, 20), lensMat)
    lens.rotation.x = Math.PI / 2
    lens.position.set(0, ROOM_H - 1.25, 1.25)
    scene.add(lens)

    // Lens inner glass
    const lensGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 0.08, 16),
      new THREE.MeshBasicMaterial({ color: 0x2244aa, transparent: true, opacity: 0.7 })
    )
    lensGlass.rotation.x = Math.PI / 2
    lensGlass.position.set(0, ROOM_H - 1.25, 1.15)
    scene.add(lensGlass)

    // Projector heat vent stripes on top
    for (let i = -2; i <= 2; i++) {
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.005, 0.5), new THREE.MeshLambertMaterial({ color: 0x222222 }))
      vent.position.set(i * 0.15, ROOM_H - 1.15, 1.48)
      scene.add(vent)
    }

    // Orange power indicator
    const indicator = new THREE.Mesh(
      new THREE.SphereGeometry(0.018, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xff6600 })
    )
    indicator.position.set(0.35, ROOM_H - 1.18, 1.28)
    scene.add(indicator)
    const indicatorGlow = new THREE.PointLight(0xff6600, 0.3, 0.4)
    indicatorGlow.position.copy(indicator.position)
    scene.add(indicatorGlow)

    /* ── Projector beam cone (visible light) ── */
    const beamLength = 14
    const beamGeo = new THREE.ConeGeometry(1.9, beamLength, 32, 1, true)
    // Stronger opacity and AdditiveBlending to stand out against whitish walls
    const beamMat = new THREE.MeshBasicMaterial({
      color: 0xeeeeff, transparent: true, opacity: 0.08, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false
    })
    const beam = new THREE.Mesh(beamGeo, beamMat)
    beam.position.set(0, ROOM_H - 1.25 - beamLength / 2 + 0.5, 1.5 - beamLength / 2 + 1.2)
    beam.rotation.x = Math.PI / 2 - 0.18
    scene.add(beam)

    // Inner brighter core of the beam
    const beamCoreGeo = new THREE.ConeGeometry(0.8, beamLength * 0.9, 32, 1, true)
    const beamCoreMat = new THREE.MeshBasicMaterial({
      color: 0xfffcf0,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const beamCore = new THREE.Mesh(beamCoreGeo, beamCoreMat)
    beamCore.position.copy(beam.position)
    beamCore.rotation.copy(beam.rotation)
    scene.add(beamCore)

    // Floating dust motes (Removed to clean up the beam)
    // Adding projection animation references to the beam materials instead
    beamMat.userData = { baseOpacity: 0.08 }
    beamCoreMat.userData = { baseOpacity: 0.15 }

    /* ── Resize ── */
    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight
      camera.aspect = w / h; camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    /* ── Animate loop ── */
    const CAM_INTRO = new THREE.Vector3(0, 5.2, 1.5)
    const CAM_FINAL = new THREE.Vector3(0, 1.8, 8)
    const CAM_LOOK_INTRO = new THREE.Vector3(0, 2.0, -8.5)
    const CAM_LOOK_FINAL = new THREE.Vector3(0.0, 2.1, 0)

    const camPos = new THREE.Vector3().copy(CAM_INTRO)
    const camLook = new THREE.Vector3().copy(CAM_LOOK_INTRO)
    let flyT = 0
    const easeInOut = t => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t

    const animate = () => {
      rafRef.current = requestAnimationFrame(animate)

      const phase = animPhaseRef.current
      const t = performance.now() * 0.001

      // Projection flicker animation
      const flicker = Math.sin(t * 24.0) * 0.005 + Math.sin(t * 13.0) * 0.004 + Math.random() * 0.004
      beamMat.opacity = beamMat.userData.baseOpacity + flicker
      beamCoreMat.opacity = beamCoreMat.userData.baseOpacity + flicker * 1.5
      projSpot.intensity = 5.5 + flicker * 20.0
      screenGlow.intensity = 3.5 + flicker * 10.0

      if (phase === 'flythrough') {
        flyT = Math.min(flyT + 0.006, 1)
        const e = easeInOut(flyT)
        camPos.lerpVectors(CAM_INTRO, CAM_FINAL, e)
        camLook.lerpVectors(CAM_LOOK_INTRO, CAM_LOOK_FINAL, e)
        if (flyT >= 1) animPhaseRef.current = 'idle'
      }

      if (phase === 'idle') {
        // Subtle cursor-driven tilt
        const mx = mouseNorm.current.x
        const my = mouseNorm.current.y
        const targetX = CAM_FINAL.x + mx * 1.2
        const targetY = CAM_FINAL.y + my * -0.4
        const targetZ = CAM_FINAL.z

        camPos.x += (targetX - camPos.x) * 0.04
        camPos.y += (targetY - camPos.y) * 0.04
        camPos.z += (targetZ - camPos.z) * 0.04
        // look direction follows mouse slightly
        camLook.x += (mx * 0.6 - camLook.x) * 0.04
      }

      camera.position.copy(camPos)
      camera.lookAt(camLook)
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      textures.forEach(t => t.dispose())
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement)
    }
  }, [])

  /* ── Trigger flythrough when phase changes to 'room' ── */
  useEffect(() => {
    if (phase === 'room') {
      animPhaseRef.current = 'flythrough'
    }
  }, [phase])

  /* ── Mouse tracking ── */
  const onMouseMove = (e) => {
    const rect = mountRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseNorm.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
    mouseNorm.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
    if (dragRef.current.active) {
      dragRef.current.delta = e.clientX - dragRef.current.lastX
      dragRef.current.lastX = e.clientX
    }
  }
  const onMouseDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, lastX: e.clientX, delta: 0 }
  }
  const onMouseUp = () => {
    const { delta } = dragRef.current
    if (Math.abs(delta) > 8 && animPhaseRef.current === 'idle') {
      const dir = delta < 0 ? 1 : -1
      const next = (projIdx.current + dir + PROJECTS.length) % PROJECTS.length
      projIdx.current = next
      if (screenMeshRef.current) {
        screenMeshRef.current.material.map = texturesRef.current[next]
        screenMeshRef.current.material.needsUpdate = true
      }
      setCurrentProject(next)
    }
    dragRef.current.active = false
  }

  return (
    <section
      ref={sectionRef}
      style={{ position: 'relative', width: '100%', height: '100vh', background: '#0a0a0a', overflow: 'hidden' }}
    >
      {/* "MY WORKS" title intro overlay */}
      <AnimatePresence>
        {phase === 'title' && (
          <motion.div
            key="myworks"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              position: 'absolute', inset: 0, zIndex: 20,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: '#0a0a0a',
            }}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: 'clamp(3rem, 12vw, 14rem)',
                textTransform: 'uppercase', lineHeight: 0.85,
                letterSpacing: '-0.05em', color: '#fff',
              }}
            >
              MY
            </motion.div>
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: 'clamp(3rem, 12vw, 14rem)',
                textTransform: 'uppercase', lineHeight: 0.85,
                letterSpacing: '-0.05em', color: 'var(--muted)',
              }}
            >
              WORKS
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Section label */}
      <div style={{
        position: 'absolute', top: 24, left: 48, right: 48,
        display: 'flex', justifyContent: 'space-between', zIndex: 10,
        pointerEvents: 'none',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
          3/5 &nbsp;&nbsp; SELECTED WORK
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
          ← DRAG TO CHANGE →
        </span>
      </div>

      {/* Three.js canvas */}
      <div
        ref={mountRef}
        style={{ width: '100%', height: '100%', cursor: dragRef.current.active ? 'grabbing' : 'grab' }}
        onMouseMove={onMouseMove}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={e => onMouseDown({ clientX: e.touches[0].clientX })}
        onTouchMove={e => { mouseNorm.current.x = ((e.touches[0].clientX / window.innerWidth) - 0.5) * 2; if (dragRef.current.active) { dragRef.current.delta = e.touches[0].clientX - dragRef.current.lastX; dragRef.current.lastX = e.touches[0].clientX } }}
        onTouchEnd={onMouseUp}
      />

      {/* Bottom slide indicators */}
      <div style={{
        position: 'absolute', bottom: 28, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        pointerEvents: 'none', zIndex: 10,
      }}>
        <div style={{ display: 'flex', gap: 10 }}>
          {PROJECTS.map((_, i) => (
            <div key={i} style={{
              width: i === currentProject ? 24 : 6, height: 6,
              borderRadius: 3, background: i === currentProject ? '#fff' : 'rgba(255,255,255,0.18)',
              transition: 'all 0.35s ease',
            }} />
          ))}
        </div>
        <p style={{
          fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1rem',
          color: 'rgba(255,255,255,0.6)', letterSpacing: '-0.03em', textTransform: 'uppercase',
        }}>
          {PROJECTS[currentProject].title}
        </p>
      </div>
    </section>
  )
}
