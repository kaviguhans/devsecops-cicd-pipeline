
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  Float,
  MeshDistortMaterial,
  Sphere,
  Stars,
} from '@react-three/drei'

function HolographicSphere() {
  const sphereRef = useRef(null)

  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.25
      sphereRef.current.rotation.x += delta * 0.12
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
      <Sphere ref={sphereRef} args={[1, 64, 64]} scale={1.15}>
        <MeshDistortMaterial
          color="#800020"
          emissive="#4b0018"
          emissiveIntensity={0.65}
          roughness={0.2}
          metalness={0.8}
          distort={0.22}
          speed={2}
        />
      </Sphere>
    </Float>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[3, 3, 4]} intensity={35} color="#ffd1dc" />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#a52a4a" />

      <Stars
        radius={12}
        depth={5}
        count={90}
        factor={2}
        fade
        speed={0.5}
      />

      <HolographicSphere />
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="three-scene">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  )
}