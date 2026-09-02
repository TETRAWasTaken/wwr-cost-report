import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface PartGroupProps {
  active: boolean
  accentColor: string
  position?: [number, number, number]
  children: React.ReactNode
}

/**
 * Wraps a cluster of meshes representing one cost category on the car.
 * When `active` (the user has scrolled to this category's section), every
 * standard material inside gets an animated emissive glow in the category's
 * accent colour, so the relevant hardware visibly "lights up" on the model.
 */
export default function PartGroup({ active, accentColor, position, children }: PartGroupProps) {
  const groupRef = useRef<THREE.Group>(null)
  const color = useRef(new THREE.Color(accentColor))

  useFrame((_, delta) => {
    const group = groupRef.current
    if (!group) return
    const targetIntensity = active ? 1.1 : 0.0
    group.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.isMesh) {
        const mat = mesh.material as THREE.MeshStandardMaterial
        if (mat && 'emissiveIntensity' in mat) {
          mat.emissive = color.current
          mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity ?? 0, targetIntensity, 6, delta)
        }
      }
    })
  })

  return (
    <group ref={groupRef} position={position}>
      {children}
    </group>
  )
}
