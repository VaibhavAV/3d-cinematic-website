import React, { useMemo, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface SpiralGalaxyProps {
  reducedMotion: boolean
}

export const SpiralGalaxy: React.FC<SpiralGalaxyProps> = ({ reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null)

  // Mobile detection
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  // Lightweight particle count: ~800 desktop, ~300 mobile
  const particleCount = isMobile ? 300 : 800

  // Build galaxy geometry using useMemo
  const geometry = useMemo(() => {
    const count = particleCount
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const arms = 3
    const armCount = Math.floor(count / arms)
    const starCount = count - armCount * arms

    const coreColor1 = new THREE.Color(0xf5f5f5) // white
    const coreColor2 = new THREE.Color(0x00d4aa) // cyan
    const armColor1 = new THREE.Color(0x00d4ff) // electric blue
    const armColor2 = new THREE.Color(0x6366f1) // violet

    let idx = 0

    // Generate 3 logarithmic spiral arms
    for (let arm = 0; arm < arms; arm++) {
      const armOffset = (arm / arms) * Math.PI * 2
      for (let i = 0; i < armCount; i++) {
        const u = i / armCount
        // Logarithmic spiral: r = R_MAX * pow(u, 1.4) — density decreases outward
        const r = 18 * Math.pow(u, 1.4)
        // Distribute points along the spiral with some vertical variation
        const theta = armOffset + u * Math.PI * 8
        const x = r * Math.cos(theta)
        const y = r * Math.sin(theta)
        const z = (Math.random() - 0.5) * 2

        positions[idx * 3] = x
        positions[idx * 3 + 1] = y
        positions[idx * 3 + 2] = z

        // Core: white/cyan particles near center; arms: blue → violet gradient
        if (r < 5) {
          const t = r / 5
          const c = coreColor1.clone().lerp(coreColor2, t)
          colors[idx * 3] = c.r
          colors[idx * 3 + 1] = c.g
          colors[idx * 3 + 2] = c.b
        } else {
          const t = Math.min(1, r / 18)
          const c = armColor1.clone().lerp(armColor2, t)
          colors[idx * 3] = c.r
          colors[idx * 3 + 1] = c.g
          colors[idx * 3 + 2] = c.b
        }
        idx++
      }
    }

    // Add a few sparse star particles in outer shell
    for (let i = 0; i < starCount; i++) {
      const r = 22 + Math.random() * 4
      const theta = Math.random() * Math.PI * 2
      const x = r * Math.cos(theta)
      const y = r * Math.sin(theta)
      const z = (Math.random() - 0.5) * 2

      positions[idx * 3] = x
      positions[idx * 3 + 1] = y
      positions[idx * 3 + 2] = z

      const c = Math.random() < 0.6 ? coreColor1 : armColor1
      c.r += (Math.random() - 0.5) * 0.1
      c.g += (Math.random() - 0.5) * 0.1
      c.b += (Math.random() - 0.5) * 0.1
      colors[idx * 3] = c.r
      colors[idx * 3 + 1] = c.g
      colors[idx * 3 + 2] = c.b
      idx++
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeBoundingSphere()
    return geo
  }, [])

  // Simple PointsMaterial — no expensive custom shaders
  const material = useMemo(() => new THREE.PointsMaterial({
    size: 0.15,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  }), [])

  // Pause rendering when hero is hidden or tab is inactive
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) groupRef.current?.rotation.set(0, 0, 0)
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      // Reduced motion: freeze rotation
      groupRef.current?.rotation.set(0, 0, 0)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [reducedMotion])

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={material} />
    </group>
  )
}
