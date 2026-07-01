import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/** Builds a simple stylized leaf shape as an extruded 2D silhouette. */
function useLeafGeometry() {
  return useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, -1)
    shape.bezierCurveTo(0.75, -0.4, 0.65, 0.6, 0, 1.2)
    shape.bezierCurveTo(-0.65, 0.6, -0.75, -0.4, 0, -1)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 2,
    })
    geo.center()
    return geo
  }, [])
}

export function Leaf({ position, scale = 1, color = '#5c7a3f', speed = 1, tilt = 0 }) {
  const ref = useRef()
  const geometry = useLeafGeometry()

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime * speed
    ref.current.rotation.z = Math.sin(t * 0.5) * 0.25 + tilt
    ref.current.rotation.y = Math.sin(t * 0.35) * 0.6
  })

  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.4}>
      <mesh ref={ref} geometry={geometry} position={position} scale={scale} castShadow>
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  )
}
