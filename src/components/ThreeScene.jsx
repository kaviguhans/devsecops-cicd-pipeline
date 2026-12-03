
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Stars } from '@react-three/drei'

function Core() {
  const coreRef = useRef(null)

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.3
      coreRef.current.rotation.x += delta * 0.15
    }
  })

  return (
    <Float speed={1.5} floatIntensity={0.3}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.48, 3]} />
        <meshPhysicalMaterial
          color="#2878d0"
          emissive="#1264c5"
          emissiveIntensity={2}
          metalness={0.75}
          roughness={0.15}
          clearcoat={1}
        />
      </mesh>
      <pointLight color="#168bff" intensity={4} distance={4} />
    </Float>
  )
}

function Rings() {
  const ring1 = useRef(null)
  const ring2 = useRef(null)
  const ring3 = useRef(null)

  useFrame((state, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.5
    if (ring2.current) ring2.current.rotation.x += delta * 0.4
    if (ring3.current) ring3.current.rotation.y -= delta * 0.3
  })

  return (
    <>
      <mesh ref={ring1} rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[0.78, 0.018, 16, 120]} />
        <meshStandardMaterial
          color="#39a9ff"
          emissive="#168bff"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={ring2} rotation={[1.1, 0.5, 0.4]}>
        <torusGeometry args={[1, 0.015, 16, 120]} />
        <meshStandardMaterial
          color="#8acbff"
          emissive="#2878d0"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh ref={ring3} rotation={[0.8, 1.1, 0.8]}>
        <torusGeometry args={[1.2, 0.012, 16, 120]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#55aaff"
          emissiveIntensity={1.5}
        />
      </mesh>
    </>
  )
}

function Satellites() {
  const satellite1 = useRef(null)
  const satellite2 = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime

    if (satellite1.current) {
      satellite1.current.position.set(
        Math.cos(t * 0.9) * 1.05,
        Math.sin(t * 0.9) * 0.55,
        Math.sin(t * 0.9) * 0.4
      )
    }

    if (satellite2.current) {
      satellite2.current.position.set(
        Math.cos(t * 0.65 + Math.PI) * 0.85,
        Math.sin(t * 0.65 + Math.PI) * 0.8,
        Math.cos(t * 0.65) * 0.35
      )
    }
  })

  return (
    <>
      <mesh ref={satellite1}>
        <sphereGeometry args={[0.065, 24, 24]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#168bff"
          emissiveIntensity={4}
        />
      </mesh>

      <mesh ref={satellite2}>
        <sphereGeometry args={[0.045, 24, 24]} />
        <meshStandardMaterial
          color="#8acbff"
          emissive="#168bff"
          emissiveIntensity={4}
        />
      </mesh>
    </>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1} />

      <pointLight
        position={[3, 3, 4]}
        intensity={25}
        color="#168bff"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={15}
        color="#55aaff"
      />

      <Stars
        radius={10}
        depth={5}
        count={120}
        factor={2}
        fade
        speed={0.5}
      />

      <Core />
      <Rings />
      <Satellites />
    </>
  )
}

export default function ThreeScene() {
  return (
  <div
    className="three-scene"
    style={{
      width: '100%',
      height: '220px',
      background: '#071426',
      position: 'relative',
      overflow: 'visible',
    }}
  >
    <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
      <Scene />
    </Canvas>
  </div>
)
