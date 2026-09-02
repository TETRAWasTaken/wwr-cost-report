import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scrollStore } from '../../hooks/scrollStore'
import type { Vec3 } from '../../data/costData'

export interface KeyframeLite {
  cameraPos: Vec3
  cameraTarget: Vec3
}

interface Props {
  keyframes: KeyframeLite[]
}

const tmpA = new THREE.Vector3()
const tmpB = new THREE.Vector3()

export default function CameraRig({ keyframes }: Props) {
  const { camera } = useThree()
  const smoothedPos = useRef(new THREE.Vector3(...keyframes[0].cameraPos))
  const smoothedTarget = useRef(new THREE.Vector3(...keyframes[0].cameraTarget))
  const t = useRef(0)

  // Reset camera listener
  useEffect(() => {
    const handleReset = () => {
      const lastKeyframe = keyframes[keyframes.length - 1]
      smoothedPos.current.set(...lastKeyframe.cameraPos)
      smoothedTarget.current.set(...lastKeyframe.cameraTarget)
      camera.position.set(...lastKeyframe.cameraPos)
      camera.lookAt(new THREE.Vector3(...lastKeyframe.cameraTarget))
    }
    window.addEventListener('reset-3d-camera', handleReset)
    return () => window.removeEventListener('reset-3d-camera', handleReset)
  }, [keyframes, camera])

  useFrame((_, delta) => {
    t.current += delta
    const { index, frac } = scrollStore.getState()
    const maxIdx = keyframes.length - 1
    const atEnd = index >= maxIdx

    const a = keyframes[Math.min(index, maxIdx)]
    const b = keyframes[Math.min(index + 1, maxIdx)]

    tmpA.set(...a.cameraPos)
    tmpB.set(...b.cameraPos)
    tmpA.lerp(tmpB, frac)

    // Subtle idle bob for a live feel when not at the interactive showcase
    if (!atEnd) {
      tmpA.y += Math.sin(t.current * 0.6) * 0.015
    }

    tmpB.set(...a.cameraTarget).lerp(new THREE.Vector3(...b.cameraTarget), frac)

    smoothedPos.current.set(
      THREE.MathUtils.damp(smoothedPos.current.x, tmpA.x, 4.2, delta),
      THREE.MathUtils.damp(smoothedPos.current.y, tmpA.y, 4.2, delta),
      THREE.MathUtils.damp(smoothedPos.current.z, tmpA.z, 4.2, delta)
    )
    smoothedTarget.current.set(
      THREE.MathUtils.damp(smoothedTarget.current.x, tmpB.x, 5, delta),
      THREE.MathUtils.damp(smoothedTarget.current.y, tmpB.y, 5, delta),
      THREE.MathUtils.damp(smoothedTarget.current.z, tmpB.z, 5, delta)
    )

    camera.position.copy(smoothedPos.current)
    camera.lookAt(smoothedTarget.current)
  })

  return null
}
