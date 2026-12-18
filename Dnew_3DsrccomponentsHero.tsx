import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Group, ShaderMaterial, BufferGeometry, BufferAttribute } from 'three'

/* --- Procedural galaxy geometry via THREE.Points + BufferGeometry ---
   - 3 logarithmic spiral arms, particle density decreasing outward
   - dense luminous core (white/cyan), electric blue/violet outer arms
   - a small star field sprinkled on the outer shell
   - one BufferGeometry + one BufferAttribute set: low draw calls,
     no per-particle React components
*/

const createGalaxyGeometry = (count: number) => {
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const intensities = new Float32Array(count)

  const numArms = 3
  const armCount = count / numArms
  const Rmax = 8
  const numStars = 240
  let idx = 0

  // Spiral arm particles (logarithmic spirals, density decreasing outward)
  for (let arm = 0; arm < numArms; arm++) {
    const armPhase = (arm / numArms) * Math.PI * 2
    for (let j = 0; j < armCount; j++) {
      const u = armCount > 0 ? j / armCount : 0
      const theta = armPhase + u * Math.PI * 2
      // r grows sub-linearly with u so density decreases outward
      const r = Rmax * Math.pow(Math.max(u, 0.0001), 1.4)
      const phi = Math.acos(2 * Math.random() - 1)
      positions[idx] = r * Math.sin(phi) * Math.cos(theta)
      positions[idx + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[idx + 2] = r * Math.cos(phi) * 0.8
      idx++

      // Core: white/cyan; arms: electric blue -> violet
      const coreRatio = r / Rmax
      if (coreRatio < 0.5) {
        const t = coreRatio / 0.5
        colors[idx - 3] = 1.0
        colors[idx - 2] = 0.95 - t * 0.25
        colors[idx - 1] = 0.9
        intensities[idx - 3] = 1.0
      } else {
        const t = (coreRatio - 0.5) / 0.5
        colors[idx - 3] = 0.4
        colors[idx - 2] = 0.4 - t * 0.1
        colors[idx - 1] = 0.95 - t * 0.1
        intensities[idx - 3] = 0.55
      }
    }
  }

  // Star particles on a shell beyond the arms
  for (let s = 0; s < numStars; s++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = Rmax + 0.5 + Math.random() * 6
    positions[idx] = r * Math.sin(phi) * Math.cos(theta)
    positions[idx + 1] = r * Math.sin(phi) * Math.sin(theta)
    positions[idx + 2] = r * Math.cos(phi) * 0.8
    colors[idx] = 1.0
    colors[idx + 1] = 1.0
    colors[idx + 2] = 1.0
    intensities[idx] = 0.35
    idx++
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  geometry.setAttribute('intensity', new BufferAttribute(intensities, 1))
  return geometry
}

const POINT_VERTEX_SHADER = `
  attribute vec3 position;
  attribute vec3 color;
  attribute float intensity;
  varying vec3 vColor;
  varying float vIntensity;
  void main() {
    vColor = color;
    vIntensity = intensity * (1.0 - smoothstep(5.0, 12.0, length(position)));
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = 350.0 * vIntensity / max(-mvPosition.z, 0.1);
  }
`

const POINT_FRAGMENT_SHADER = `
  varying vec3 vColor;
  varying float vIntensity;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    if (length(uv) > 0.5) discard;
    gl_FragColor = vec4(vColor, vIntensity);
  }
`

/* --- SpiralGalaxy: animated particle system ---
   Slow rotation, pointer-responsive tilt, reduced-motion aware
*/

const SpiralGalaxy = ({
  reducedMotion,
  pointerTilt,
}: {
  reducedMotion: boolean
  pointerTilt: number
}) => {
  const isMobile =
    typeof window !== 'undefined' && window.innerWidth < 768

  const particleCount = useMemo(() => {
    if (reducedMotion || isMobile) return 4000
    return 15000
  }, [reducedMotion, isMobile])

  const geometry = useMemo(
    () => createGalaxyGeometry(particleCount),
    [particleCount],
  )

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: POINT_VERTEX_SHADER,
        fragmentShader: POINT_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: 2, // AdditiveBlending
        uniforms: {},
      }),
    [],
  )

  const groupRef = useRef<Group>(null)

  useFrame((state, delta) => {
    if (reducedMotion) return
    const group = groupRef.current
    if (!group) return
    // Slow elegant galaxy rotation
    group.rotation.y += delta * 0.1
    // Pointer-responsive orientation (lerp toward pointer tilt)
    const k = Math.min(1, delta * 2)
    group.rotation.x += (pointerTilt - group.rotation.x) * k
    group.rotation.z += (pointerTilt * 0.5 - group.rotation.z) * k
  })

  return (
    <group ref={groupRef}>
      <points geometry={geometry} material={material} frustumCulled={false} />
    </group>
  )
}

/* Hero with split-screen cinematic layout (Phase 2.5) */

export const Hero = () => {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [pointerTilt, setPointerTilt] = useState(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const handler = () => setReducedMotion(mq.matches)
    mq.addEventListener?.('change', handler)
    return () => mq.removeEventListener?.('change', handler)
  }, [])

  // Pointer-responsive galaxy tilt
  useEffect(() => {
    if (reducedMotion) return
    const handleMove = (e: MouseEvent) => {
      const xRatio = (e.clientX / (window.innerWidth || 1)) * 2 - 1
      const yRatio = (e.clientY / (window.innerHeight || 1)) * 2 - 1
      setPointerTilt((xRatio * 0.4 + yRatio * 0.3) * 0.5)
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [reducedMotion])

  return (
    <section
      className="relative min-h-[60vh] min-h-screen overflow-x-hidden"
      aria-label="hero"
    >
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Grid: minmax(0, 45fr) minmax(0, 55fr); CSS class handles
            mobile stacking. Children get min-width: 0. */}
        <div className="hero-grid relative w-full grid gap-0 min-h-[60vh] px-6 sm:px-12 lg:px-0">
          {/* Left column: content (45%) - vertically centered */}
          <div className="relative flex flex-col justify-center min-h-[60vh] px-8 py-12 sm:py-16 lg:py-20">
            {/* Eyebrow */}
            <p
              className="text-[var(--cosmic-secondary)] tracking-wider text-sm mb-2 font-medium"
              aria-label="Digital evolution tagline"
            >
              YOUR DIGITAL EVOLUTION STARTS HERE
            </p>

            {/* Headline with clamp() sizing */}
            <h1
              className="text-[clamp(2.5rem,6vw,4.5rem)] sm:text-[clamp(3rem,7vw,5rem)] lg:text-[clamp(3.5rem,8vw,5.5rem)] font-display font-bold tracking-tight mb-6 text-[var(--cosmic-fg)]"
              id="home"
              style={{ textAlign: 'left' }}
            >
              Rooted in Technology.<br />
              Built for the Future.
            </h1>

            {/* Supporting description */}
            <p className="text-lg sm:text-xl text-[var(--cosmic-muted)] leading-relaxed mb-8">
              Engineering digital experiences that take your business beyond ordinary.
            </p>

            {/* CTA buttons */}
            <div
              className="flex flex-col sm:flex-row gap-3 mb-6"
              role="group"
              aria-label="Primary actions"
            >
              <a
                href="#contact"
                className="get-quote rounded-full bg-[var(--cosmic-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cosmic-bg)] hover:bg-opacity-90 transition-colors shadow-lg shadow-[var(--cosmic-primary)/30]"
                aria-label="Get a Quote"
              >
                Get a Quote
              </a>
              <a
                href="#services"
                className="explore-services rounded-full border-2 border-[var(--cosmic-primary)] px-6 py-2.5 text-sm font-medium text-[var(--cosmic-primary)] hover:bg-[var(--cosmic-primary)] hover:text-[var(--cosmic-bg)] transition-colors shadow-lg shadow-[var(--cosmic-primary)/30]"
                aria-label="Explore Services"
              >
                Explore Services
              </a>
            </div>

            {/* Scroll indicator */}
            <div
              className="animate-float text-[var(--cosmic-muted)]"
              aria-label="Scroll down"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>

          {/* Right column: 3D galaxy (55%) - transparent, no opaque boundary */}
          <div className="relative overflow-hidden">
            {/* Canvas container: fluid height, transparent background */}
            <div className="relative w-full h-[70vh] lg:h-[75vh] min-h-[400px] overflow-hidden">
              <Canvas
                gl={{
                  antialias: !reducedMotion,
                  alpha: true,
                }}
                camera={{ position: [0, 0, 20], fov: 50 }}
              >
                <ambientLight intensity={0.4} />
                <SpiralGalaxy
                  reducedMotion={reducedMotion}
                  pointerTilt={pointerTilt}
                />
              </Canvas>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
