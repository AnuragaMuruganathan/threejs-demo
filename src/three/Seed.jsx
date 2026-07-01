import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/**
 * A stylized seed/grain — an elongated icosahedron with a subtle wax sheen.
 * Wrapped in <Float> for idle drift; slow self-rotation adds life.
 */
export function Seed({ position, scale = 1, color = '#d8b25a', speed = 1, rotationOffset = 0 }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + rotationOffset
    if (ref.current) {
      ref.current.rotation.x = t * 0.3
      ref.current.rotation.y = t * 0.45
    }
  })

  return (
    <Float speed={speed * 1.4} rotationIntensity={0.5} floatIntensity={1.1}>
      <mesh ref={ref} position={position} scale={[scale * 0.62, scale, scale * 0.62]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={0.35}
          metalness={0.15}
          flatShading
          emissive={new THREE.Color(color).multiplyScalar(0.15)}
        />
      </mesh>
    </Float>
  )
}
