"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { Float, MeshTransmissionMaterial, Sparkles } from "@react-three/drei"
import { useEffect, useMemo, useRef, useState } from "react"
import { BufferGeometry, Float32BufferAttribute } from "three"
import type { Mesh } from "three"

function CoreObject() {
  const core = useRef<Mesh>(null)
  const ring = useRef<Mesh>(null)
  const pointGeometry = useMemo(() => {
    const geometry = new BufferGeometry()
    const positions = new Float32Array(90 * 3)
    for (let index = 0; index < 90; index += 1) {
      const phi = Math.acos(-1 + (2 * index) / 90)
      const theta = Math.sqrt(90 * Math.PI) * phi
      positions.set([Math.cos(theta) * Math.sin(phi) * 1.28, Math.sin(theta) * Math.sin(phi) * 1.28, Math.cos(phi) * 1.28], index * 3)
    }
    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3))
    return geometry
  }, [])

  useFrame((state, delta) => {
    if (core.current) {
      core.current.rotation.x += delta * 0.12
      core.current.rotation.y += delta * 0.2
      core.current.rotation.z = state.pointer.x * 0.12
    }
    if (ring.current) {
      ring.current.rotation.x = Math.PI * 0.32 + state.pointer.y * 0.08
      ring.current.rotation.y += delta * 0.08
    }
    state.camera.position.x += (state.pointer.x * 0.14 - state.camera.position.x) * delta
    state.camera.position.y += (state.pointer.y * 0.1 - state.camera.position.y) * delta
    state.camera.position.z += (4.5 + Math.min(window.scrollY, 600) * 0.0002 - state.camera.position.z) * delta
    state.camera.lookAt(0, 0, 0)
  })

  return <group>
    <Float speed={1.15} rotationIntensity={0.16} floatIntensity={0.22}>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.84, 2]} />
        <MeshTransmissionMaterial color="#b8a46a" roughness={0.18} thickness={0.62} transmission={0.62} ior={1.35} chromaticAberration={0.045} backside />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI * 0.32, 0, -0.25]}>
        <torusGeometry args={[1.17, 0.008, 8, 160]} />
        <meshBasicMaterial color="#b8a46a" transparent opacity={0.7} />
      </mesh>
      <points geometry={pointGeometry}><pointsMaterial color="#b8a46a" size={0.025} sizeAttenuation transparent opacity={0.82} /></points>
    </Float>
    <Sparkles count={28} scale={4.2} size={1.5} speed={0.22} color="#b8a46a" opacity={0.52} />
    <ambientLight intensity={0.7} />
    <pointLight position={[3, 2, 4]} intensity={13} color="#f2f0e9" />
    <pointLight position={[-3, -2, -3]} intensity={8} color="#b8a46a" />
  </group>
}

export default function DigitalCore() {
  const root = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)
    const onMotionChange = (event: MediaQueryListEvent) => setPrefersReducedMotion(event.matches)
    mediaQuery.addEventListener("change", onMotionChange)
    const node = root.current
    if (!node || !("IntersectionObserver" in window)) {
      setIsVisible(true)
      return () => mediaQuery.removeEventListener("change", onMotionChange)
    }
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { rootMargin: "120px" })
    observer.observe(node)
    return () => {
      observer.disconnect()
      mediaQuery.removeEventListener("change", onMotionChange)
    }
  }, [])

  return <div ref={root} className="digital-core" aria-hidden="true"><Canvas frameloop={isVisible && !prefersReducedMotion ? "always" : "never"} camera={{ position: [0, 0, 4.5], fov: 42 }} dpr={[1, 1.35]} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={<div className="core-fallback"><span>SS</span></div>}>
    <CoreObject />
  </Canvas></div>
}
