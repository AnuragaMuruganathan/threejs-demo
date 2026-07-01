import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * A drifting field of pollen/dust motes. Instanced points for cheap density —
 * hundreds of particles at effectively no per-frame cost.
 */
export function Pollen({ count = 380, radius = 14 }) {
  const ref = useRef()

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * radius * 2
      positions[i * 3 + 1] = (Math.random() - 0.5) * radius * 1.4
      positions[i * 3 + 2] = (Math.random() - 0.5) * radius
      speeds[i] = 0.2 + Math.random() * 0.6
    }
    return { positions, speeds }
  }, [count, radius])

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const geo = ref.current
    if (!geo) return
    const arr = geo.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * 0.004
      arr[i * 3 + 0] += Math.sin(t * 0.3 + i) * 0.0015
      if (arr[i * 3 + 1] > radius * 0.7) arr[i * 3 + 1] = -radius * 0.7
    }
    geo.attributes.position.needsUpdate = true
  })

  return (
    <points>
      <bufferGeometry ref={ref}>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#f2c65a"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}
