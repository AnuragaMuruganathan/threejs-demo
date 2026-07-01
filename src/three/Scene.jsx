import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei'
import * as THREE from 'three'
import { Seed } from './Seed'
import { Leaf } from './Leaf'
import { HoneyDrop } from './HoneyDrop'
import { Pollen } from './Pollen'
import { scrollState } from './scrollStore'

// Camera waypoints keyed to page scroll progress (0..1). The rig lerps between
// the two nearest keyframes, so adding sections is just adding a stop.
const CAM_KEYS = [
  { at: 0.0, pos: [0, 0.2, 8.5], look: [0, 0, 0] }, // hero
  { at: 0.28, pos: [3.2, 0.8, 6.5], look: [0, 0, 0] }, // about
  { at: 0.52, pos: [-3.0, -0.4, 6.0], look: [0.5, 0, 0] }, // products
  { at: 0.76, pos: [2.4, 1.4, 5.4], look: [-0.4, 0.2, 0] }, // seeds
  { at: 1.0, pos: [0, 0.4, 9.5], look: [0, 0, 0] }, // contact
]

function sampleCam(p) {
  let a = CAM_KEYS[0]
  let b = CAM_KEYS[CAM_KEYS.length - 1]
  for (let i = 0; i < CAM_KEYS.length - 1; i++) {
    if (p >= CAM_KEYS[i].at && p <= CAM_KEYS[i + 1].at) {
      a = CAM_KEYS[i]
      b = CAM_KEYS[i + 1]
      break
    }
  }
  const span = b.at - a.at || 1
  const raw = (p - a.at) / span
  // smoothstep for eased transitions between stops
  const t = raw * raw * (3 - 2 * raw)
  return {
    pos: [
      THREE.MathUtils.lerp(a.pos[0], b.pos[0], t),
      THREE.MathUtils.lerp(a.pos[1], b.pos[1], t),
      THREE.MathUtils.lerp(a.pos[2], b.pos[2], t),
    ],
    look: [
      THREE.MathUtils.lerp(a.look[0], b.look[0], t),
      THREE.MathUtils.lerp(a.look[1], b.look[1], t),
      THREE.MathUtils.lerp(a.look[2], b.look[2], t),
    ],
  }
}

function CameraRig() {
  const { camera } = useThree()
  const target = useRef(new THREE.Vector3())

  useFrame(() => {
    const { pos, look } = sampleCam(scrollState.progress)
    // pointer parallax adds a gentle drift on top of the scroll path
    const px = scrollState.pointer.x * 0.5
    const py = -scrollState.pointer.y * 0.35

    camera.position.lerp(new THREE.Vector3(pos[0] + px, pos[1] + py, pos[2]), 0.06)
    target.current.lerp(new THREE.Vector3(look[0], look[1], look[2]), 0.06)
    camera.lookAt(target.current)
  })

  return null
}

export function Scene() {
  const keyLight = useRef()

  useFrame((state) => {
    // sun-like key light slowly arcs for living shadows
    if (keyLight.current) {
      const t = state.clock.elapsedTime * 0.15
      keyLight.current.position.x = Math.sin(t) * 6
      keyLight.current.position.z = Math.cos(t) * 4 + 4
    }
  })

  return (
    <>
      <color attach="background" args={['#0a1a0e']} />
      <fog attach="fog" args={['#0a1a0e', 9, 22]} />

      <CameraRig />

      {/* Lighting */}
      <ambientLight intensity={0.35} color="#cfe0b0" />
      <directionalLight
        ref={keyLight}
        position={[4, 6, 6]}
        intensity={2.6}
        color="#ffd98a"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      >
        <orthographicCamera attach="shadow-camera" args={[-8, 8, 8, -8, 0.1, 30]} />
      </directionalLight>
      <pointLight position={[-5, -2, 2]} intensity={20} color="#e0a72e" distance={14} decay={2} />
      <pointLight position={[0, 3, -4]} intensity={12} color="#7a8b5c" distance={16} decay={2} />

      <Environment preset="sunset" environmentIntensity={0.5} />

      {/* Hero centrepiece */}
      <HoneyDrop position={[0, 0, 0]} scale={1.35} />

      {/* Floating seeds */}
      <Seed position={[-3.2, 1.4, -1]} scale={0.55} color="#d8b25a" speed={1.1} rotationOffset={0.5} />
      <Seed position={[3.4, -1.2, -0.5]} scale={0.7} color="#c8791f" speed={0.9} rotationOffset={1.2} />
      <Seed position={[2.6, 1.9, -2]} scale={0.45} color="#e0a72e" speed={1.3} rotationOffset={2.1} />
      <Seed position={[-2.8, -1.8, -1.5]} scale={0.6} color="#b58b3a" speed={1.0} rotationOffset={3.0} />
      <Seed position={[0.5, 2.6, -3]} scale={0.4} color="#d8b25a" speed={1.2} rotationOffset={0.9} />

      {/* Leaves */}
      <Leaf position={[-4.2, -0.6, -2]} scale={0.8} color="#5c7a3f" speed={0.9} tilt={0.3} />
      <Leaf position={[4.2, 1.6, -2.5]} scale={0.65} color="#7a8b5c" speed={1.1} tilt={-0.4} />
      <Leaf position={[1.8, -2.4, -1.8]} scale={0.7} color="#6b8547" speed={1.0} tilt={0.1} />

      {/* Atmosphere */}
      <Pollen count={360} radius={13} />

      {/* Grounding contact shadow beneath the centrepiece */}
      <ContactShadows
        position={[0, -2.6, 0]}
        opacity={0.45}
        scale={16}
        blur={2.6}
        far={5}
        color="#000000"
      />

      <AdaptiveDpr pixelated />
      <AdaptiveEvents />
    </>
  )
}
