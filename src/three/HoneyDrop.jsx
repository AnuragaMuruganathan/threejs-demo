import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshTransmissionMaterial, Float } from '@react-three/drei'

/**
 * The hero centerpiece: a glossy amber honey droplet using transmission for a
 * real refractive, glass-like look. Gently bobs and rotates.
 */
export function HoneyDrop({ position = [0, 0, 0], scale = 1 }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.elapsedTime
    ref.current.rotation.y = t * 0.25
  })

  return (
    <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.8}>
      <group position={position} scale={scale}>
        <mesh ref={ref} castShadow>
          {/* teardrop-ish: a sphere squashed and tapered via scale */}
          <sphereGeometry args={[1, 64, 64]} />
          <MeshTransmissionMaterial
            thickness={1.4}
            roughness={0.06}
            transmission={1}
            ior={1.5}
            chromaticAberration={0.06}
            anisotropy={0.3}
            distortion={0.2}
            distortionScale={0.3}
            temporalDistortion={0.1}
            color="#e0a72e"
            attenuationColor="#c8791f"
            attenuationDistance={1.6}
            background={null}
          />
        </mesh>
        {/* inner glow core */}
        <mesh scale={0.55}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#f2c65a" toneMapped={false} />
        </mesh>
      </group>
    </Float>
  )
}
