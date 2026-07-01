import { Canvas } from '@react-three/fiber'
import { Suspense, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scene } from './Scene'
import { scrollState } from './scrollStore'

gsap.registerPlugin(ScrollTrigger)

/** Drives the shared scroll progress from a page-length ScrollTrigger. */
function ScrollDriver() {
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress
        scrollState.velocity = self.getVelocity()
      },
    })
    return () => st.kill()
  }, [])
  return null
}

/**
 * Fixed full-viewport WebGL layer. dpr is capped for performance; the frameloop
 * runs always (objects idle-animate) but AdaptiveDpr throttles under load.
 */
export function Experience() {
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
      if (!gl) setSupported(false)
    } catch {
      setSupported(false)
    }
  }, [])

  if (!supported) return null

  return (
    <>
      <ScrollDriver />
      <Canvas
        className="webgl-canvas"
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{ position: [0, 0.2, 8.5], fov: 42, near: 0.1, far: 100 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </>
  )
}
