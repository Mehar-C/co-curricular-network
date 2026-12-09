import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticleFieldProps {
  count: number
  scrollProgressRef: MutableRefObject<number>
}

function ParticleField({ count, scrollProgressRef }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const { positions, colors, basePositions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const base = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)

    const coral = new THREE.Color('#F25F73')
    const teal = new THREE.Color('#12A99A')
    const slate = new THREE.Color('#6B7E97')

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const x = (Math.random() - 0.5) * 14
      const y = (Math.random() - 0.5) * 9
      const z = (Math.random() - 0.5) * 8 - 1

      pos[i3] = x
      pos[i3 + 1] = y
      pos[i3 + 2] = z

      base[i3] = x
      base[i3 + 1] = y
      base[i3 + 2] = z

      const pick = i % 5
      const c = pick === 0 || pick === 1 ? coral : pick === 2 ? teal : slate
      col[i3] = c.r
      col[i3 + 1] = c.g
      col[i3 + 2] = c.b
    }

    return { positions: pos, colors: col, basePositions: base }
  }, [count])

  useFrame((state, delta) => {
    const pts = pointsRef.current
    if (!pts) return

    const progress = scrollProgressRef.current
    const elapsed = state.clock.elapsedTime
    const posAttr = pts.geometry.attributes.position as THREE.BufferAttribute
    const arr = posAttr.array as Float32Array

    // Subtle drift + Z-axis portal warp as user scrolls through the keyhole
    const warpZ = progress * 5.5
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const bx = basePositions[i3]
      const by = basePositions[i3 + 1]
      const bz = basePositions[i3 + 2]

      arr[i3] = bx + Math.sin(elapsed * 0.35 + i) * 0.14
      arr[i3 + 1] = by + Math.cos(elapsed * 0.28 + i * 0.7) * 0.14
      // Wrap Z smoothly so particles stream toward the viewer during scroll
      let z = bz + warpZ
      if (z > 4) z = ((z + 4) % 8) - 4
      arr[i3 + 2] = z
    }
    posAttr.needsUpdate = true

    pts.rotation.z += delta * 0.015
    pts.rotation.y = state.pointer.x * 0.08
    pts.rotation.x = -state.pointer.y * 0.06
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

interface AmbientParticlesProps {
  scrollProgressRef: MutableRefObject<number>
}

export function AmbientParticles({ scrollProgressRef }: AmbientParticlesProps) {
  const [particleCount, setParticleCount] = useState(140)
  const [canRender, setCanRender] = useState(false)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqMobile = window.matchMedia('(max-width: 767px)')

    const update = () => {
      setCanRender(!mqMotion.matches)
      setParticleCount(mqMobile.matches ? 65 : 150)
    }

    update()
    mqMotion.addEventListener('change', update)
    mqMobile.addEventListener('change', update)
    return () => {
      mqMotion.removeEventListener('change', update)
      mqMobile.removeEventListener('change', update)
    }
  }, [])

  if (!canRender) return null

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-80"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      >
        <ParticleField count={particleCount} scrollProgressRef={scrollProgressRef} />
      </Canvas>
    </div>
  )
}
