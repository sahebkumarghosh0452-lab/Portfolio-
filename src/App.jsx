import React, { Suspense } from 'react'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import PhysicsWords from './components/PhysicsWords'
import Services from './components/Services'
import Connect from './components/Footer'

// Dynamically load the heavy 3D projector room
const ProjectorRoom = React.lazy(() => import('./components/Projects'))

export default function App() {
  return (
    <>
      <Preloader />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <PhysicsWords />
        <Suspense fallback={
          <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', color: '#fff' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', letterSpacing: '0.1em' }}>LOADING 3D ROOM...</span>
          </div>
        }>
          <ProjectorRoom />
        </Suspense>
        <Services />
      </main>
      <Connect />
    </>
  )
}
