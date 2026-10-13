import { Component, Suspense, useEffect, useRef, type ReactNode } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import ProceduralCar from './ProceduralCar'

interface Props {
  activeId: string | null
  isInteractive?: boolean
}

const GLB_PATH = '/model/car.glb'

interface MeshItem {
  mesh: THREE.Mesh
  material: THREE.MeshStandardMaterial
  category: string
  isOuterBody: boolean
}

function GLBCar({ activeId, isInteractive }: { activeId: string | null; isInteractive?: boolean }) {
  const { scene } = useGLTF(GLB_PATH)
  const itemsRef = useRef<MeshItem[]>([])
  const accentRed = useRef(new THREE.Color('#ff1436'))
  const accentBlue = useRef(new THREE.Color('#1f6fff'))

  // Turntable hand control
  const turntableRef = useRef<THREE.Group>(null)
  const currentRot = useRef({ y: 0, x: 0 })
  const targetRot = useRef({ y: 0, x: 0 })
  const isDragging = useRef(false)
  const prevPointer = useRef({ x: 0, y: 0 })
  const lastActiveTime = useRef(Date.now())

  useEffect(() => {
    if (!isInteractive) {
      targetRot.current = { y: 0, x: 0 }
      return
    }

    const onPointerDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null
      if (
        el &&
        (el.closest('button') ||
          el.closest('a') ||
          el.closest('.sector-nav') ||
          el.closest('.interactive-stage-hud') ||
          el.closest('.topbar') ||
          el.closest('.summary-panel'))
      ) {
        return
      }

      isDragging.current = true
      prevPointer.current = { x: e.clientX, y: e.clientY }
      lastActiveTime.current = Date.now()
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return
      const dx = e.clientX - prevPointer.current.x
      const dy = e.clientY - prevPointer.current.y
      prevPointer.current = { x: e.clientX, y: e.clientY }
      lastActiveTime.current = Date.now()

      targetRot.current.y += dx * 0.007
      targetRot.current.x = Math.max(-0.35, Math.min(0.4, targetRot.current.x + dy * 0.004))
    }

    const onPointerUp = () => {
      isDragging.current = false
    }

    const onReset = () => {
      targetRot.current = { y: 0, x: 0 }
      lastActiveTime.current = Date.now()
    }

    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('reset-3d-camera', onReset)

    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('reset-3d-camera', onReset)
    }
  }, [isInteractive])

  useEffect(() => {
    if (!scene) return

    const items: MeshItem[] = []

    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true

        const origMat = (Array.isArray(mesh.material) ? mesh.material[0] : mesh.material) as THREE.MeshStandardMaterial
        if (origMat) {
          const mat = origMat.clone()
          // Only enable vertexColors if the mesh geometry actually contains a color attribute
          mat.vertexColors = !!mesh.geometry.attributes.color
          mat.roughness = 0.35
          mat.metalness = 0.4
          mat.envMapIntensity = 1.2
          mesh.material = mat

          if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox()
          const geomBox = mesh.geometry.boundingBox!
          const center = new THREE.Vector3()
          const size = new THREE.Vector3()
          geomBox.getCenter(center)
          geomBox.getSize(size)

          const name = mesh.name || ''

          // Check if this is an outer bodywork panel (in meters)
          const isOuterBody = (
            (size.y > 0.45 && size.x > 0.60) ||
            name === 'Body1_103' ||
            name === 'Body1_101' ||
            name === 'Body1_11' ||
            name.includes('Body1_11') ||
            (size.x > 1.5 && size.z < 0.15)
          )

          // World coordinates after rotation [-Math.PI/2, 0, Math.PI/2] and offset [0.01, 0.392, 1.208]:
          // Front is at +Z (~ +1.47m), Rear Wing is at -Z (~ -1.47m)
          const wx = -center.y + 0.01
          const wy = center.z + 0.392
          const wz = -center.x + 1.208

          const sx = size.y
          const sz = size.x

          let cat = 'chassis'

          // 1. Wheels & Brakes
          const isCorner = Math.abs(wx) > 0.42 && wy < 0.48
          const isFrontZ = Math.abs(wz - 0.40) < 0.28
          const isRearZ = Math.abs(wz - (-1.11)) < 0.28

          if (isCorner && (isFrontZ || isRearZ)) {
            if (Math.abs(wx) < 0.52) {
              cat = 'brakes'
            } else {
              cat = 'wheels'
            }
          }
          // 2. Suspension wishbones / links
          else if (
            (Math.abs(wz - 0.40) < 0.35 || Math.abs(wz - (-1.0)) < 0.35) &&
            Math.abs(wx) >= 0.18 &&
            Math.abs(wx) <= 0.58 &&
            wy > 0.10 &&
            wy < 0.55 &&
            (sz > 0.15 || sx > 0.15)
          ) {
            cat = 'suspension'
          }
          // 3. Drivetrain: strictly power transmission
          else if (
            !isOuterBody &&
            wy < 0.52 &&
            (wz <= -0.98 && wz >= -1.28 && Math.abs(wx) < 0.50)
          ) {
            cat = 'drivetrain'
          }
          // 4. Engine & Tractive
          else if (
            !isOuterBody &&
            (wz > -0.98 && wz <= -0.28 && Math.abs(wx) < 0.42 && wy < 0.72)
          ) {
            cat = 'engine'
          }
          // 5. Steering: cockpit column & steering wheel
          else if (wz >= 0.30 && wz <= 0.65 && Math.abs(wx) < 0.25 && wy >= 0.38 && wy <= 0.65) {
            cat = 'steering'
          }
          // 6. Aerodynamics: front and rear wings
          else if (wz > 1.05 || (wz < -1.05 && wy > 0.50)) {
            cat = 'aero'
          }
          // 7. Default
          else {
            cat = 'chassis'
          }

          items.push({
            mesh,
            material: mat,
            category: cat,
            isOuterBody,
          })
        }
      }
    })

    itemsRef.current = items
  }, [scene])

  useFrame((_, delta) => {
    // Smooth damping for turntable rotation
    if (isInteractive && !isDragging.current && Date.now() - lastActiveTime.current > 2500) {
      targetRot.current.y += delta * 0.14
    }

    currentRot.current.y = THREE.MathUtils.damp(currentRot.current.y, targetRot.current.y, 8, delta)
    currentRot.current.x = THREE.MathUtils.damp(currentRot.current.x, targetRot.current.x, 8, delta)

    if (turntableRef.current) {
      turntableRef.current.rotation.y = currentRot.current.y
      turntableRef.current.rotation.x = currentRot.current.x
    }

    const items = itemsRef.current
    if (!items.length) return

    const isInternalView = (
      activeId === 'engine' ||
      activeId === 'drivetrain' ||
      activeId === 'steering' ||
      activeId === 'electronics' ||
      activeId === 'misc' ||
      activeId === 'brakes'
    )

    const targetBodyOpacity = activeId === 'engine' || activeId === 'drivetrain' ? 0.08 : isInternalView ? 0.22 : 1.0
    const isBlueAccent = activeId === 'chassis' || activeId === 'engine'
    const targetAccentColor = isBlueAccent ? accentBlue.current : accentRed.current

    for (let i = 0; i < items.length; i++) {
      const item = items[i]
      const mat = item.material

      // 1. Bodywork X-Ray / Transparency
      if (item.isOuterBody) {
        mat.transparent = true
        mat.opacity = THREE.MathUtils.damp(mat.opacity, targetBodyOpacity, 6, delta)
        mat.depthWrite = mat.opacity > 0.8
      }

      // 2. Subsystem Active Glow
      const isPartActive = activeId !== null && item.category === activeId
      const targetEmissive = isPartActive ? 0.85 : 0.0

      if (isPartActive) {
        mat.emissive.copy(targetAccentColor)
      }
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity ?? 0, targetEmissive, 6, delta)
    }
  })

  return (
    <group ref={turntableRef} position={[0, 0, 0]}>
      <group
        position={[0.01, 0.392, 1.208]}
        rotation={[-Math.PI / 2, 0, Math.PI / 2]}
        scale={[1, 1, 1]}
      >
        <primitive object={scene} dispose={null} />
      </group>
    </group>
  )
}

useGLTF.preload(GLB_PATH)

class GLBBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    // Fallback if model loading fails
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/**
 * Renders the real car GLB model (car.glb),
 * scaled to real meters, aligned to ground with PBR lighting,
 * front facing forward toward +Z, rear at -Z,
 * and dynamic subsystem highlighting with X-ray transparency.
 */
export default function CarModel({ activeId, isInteractive }: Props) {
  return (
    <GLBBoundary fallback={<ProceduralCar activeId={activeId} />}>
      <Suspense fallback={<ProceduralCar activeId={activeId} />}>
        <GLBCar activeId={activeId} isInteractive={isInteractive} />
      </Suspense>
    </GLBBoundary>
  )
}
