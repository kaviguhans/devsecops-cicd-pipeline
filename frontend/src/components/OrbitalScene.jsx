
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'

function OrbitalSystem() {
  const core = useRef()
  const ringA = useRef()
  const ringB = useRef()
  const ringC = useRef()

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.y += delta * 0.5
      core.current.rotation.x += delta * 0.2
    }

    if (ringA.current) ringA.current.rotation.z += delta * 0.5
    if (ringB.current) ringB.current.rotation.x += delta * 0.4
    if (ringC.current) ringC.current.rotation.y -= delta * 0.3
  })

  return (
    <>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.42, 2]} />
        <meshBasicMaterial color="#168bff" wireframe />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.28, 32, 32]} />
        <meshBasicMaterial color="#48baff" />
      </mesh>

      <mesh ref={ringA} rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[0.75, 0.018, 16, 120]} />
        <meshBasicMaterial color="#00c8ff" />
      </mesh>

      <mesh ref={ringB} rotation={[1.1, 0.5, 0.4]}>
        <torusGeometry args={[0.95, 0.014, 16, 120]} />
        <meshBasicMaterial color="#8acbff" />
      </mesh>

      <mesh ref={ringC} rotation={[0.8, 1.1, 0.8]}>
        <torusGeometry args={[1.15, 0.012, 16, 120]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <pointLight position={[2, 2, 3]} intensity={20} color="#168bff" />
    </>
  )
}

export default function OrbitalScene() {
  return (
    <div style={{ width: '100%', height: '220px', background: 'transparent' }}>
      <Canvas camera={{ position: [0, 0, 3.8], fov: 45 }}>
        <ambientLight intensity={1} />
        <Stars radius={10} depth={5} count={100} factor={2} />
        <OrbitalSystem />
      </Canvas>
    </div>
  )
}
