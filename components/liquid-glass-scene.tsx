"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useRef, useMemo } from "react"
import type { Mesh } from "three"
import { MeshDistortMaterial, Sphere, Environment } from "@react-three/drei"

function LiquidGlassShape({
  position,
  scale = 1,
  color = "#8b5cf6",
}: {
  position: [number, number, number]
  scale?: number
  color?: string
}) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.4) * 0.3
    }
  })

  return (
    <Sphere ref={meshRef} position={position} scale={scale} args={[1, 64, 64]}>
      <MeshDistortMaterial
        color={color}
        transparent
        opacity={0.6}
        distort={0.4}
        speed={2}
        roughness={0}
        metalness={0.8}
        envMapIntensity={1}
      />
    </Sphere>
  )
}

function FlowingGlassRing({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[2, 0.6, 16, 100]} />
      <MeshDistortMaterial
        color="#06b6d4"
        transparent
        opacity={0.4}
        distort={0.6}
        speed={1.5}
        roughness={0}
        metalness={1}
        envMapIntensity={2}
      />
    </mesh>
  )
}

export default function LiquidGlassScene() {
  const shapes = useMemo(
    () => [
      { position: [-4, 2, -5] as [number, number, number], scale: 1.5, color: "#8b5cf6" },
      { position: [4, -1, -3] as [number, number, number], scale: 1.2, color: "#06b6d4" },
      { position: [0, 3, -8] as [number, number, number], scale: 2, color: "#ec4899" },
      { position: [-2, -2, -6] as [number, number, number], scale: 0.8, color: "#10b981" },
    ],
    [],
  )

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <Environment preset="night" />
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#06b6d4" />

        {shapes.map((shape, index) => (
          <LiquidGlassShape key={index} position={shape.position} scale={shape.scale} color={shape.color} />
        ))}

        <FlowingGlassRing position={[2, 0, -4]} />
        <FlowingGlassRing position={[-3, 1, -7]} />
      </Canvas>
    </div>
  )
}
