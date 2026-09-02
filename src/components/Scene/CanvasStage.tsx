import { Canvas } from '@react-three/fiber'
import { ContactShadows, Grid, Environment } from '@react-three/drei'
import CarModel from './CarModel'
import CameraRig, { type KeyframeLite } from './CameraRig'

interface Props {
  activeId: string | null
  keyframes: KeyframeLite[]
  isInteractive: boolean
}

export default function CanvasStage({ activeId, keyframes, isInteractive }: Props) {
  return (
    <div className={`canvas-stage ${isInteractive ? 'is-interactive' : ''}`} aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: 38, near: 0.1, far: 50, position: keyframes[0].cameraPos }}
      >
        <color attach="background" args={['#050507']} />
        <fog attach="fog" args={['#050507', 9, 24]} />

        <ambientLight intensity={0.4} />
        <directionalLight
          position={[4, 7, 4]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0001}
          color="#f8f9fa"
        />
        {/* Soft fill light */}
        <directionalLight position={[-4, 5, -3]} intensity={0.6} color="#dbe4ff" />

        {/* Red rim light, stage-left */}
        <pointLight position={[-4.5, 2.2, -2]} intensity={25} color="#ff1436" distance={12} decay={2} />
        {/* Blue rim light, stage-right */}
        <pointLight position={[4.5, 2, 3]} intensity={25} color="#1f6fff" distance={12} decay={2} />
        {/* Cool overhead highlight */}
        <pointLight position={[0, 4.5, 0]} intensity={10} color="#90b8ff" distance={10} decay={2} />

        <Environment preset="city" environmentIntensity={0.65} />

        <Grid
          position={[0, 0.001, 0]}
          args={[40, 40]}
          cellSize={0.5}
          cellThickness={0.5}
          cellColor="#1c1e26"
          sectionSize={2.5}
          sectionThickness={1}
          sectionColor="#3a3f52"
          fadeDistance={20}
          fadeStrength={1.4}
          infiniteGrid
        />
        <ContactShadows position={[0, 0, 0]} opacity={0.65} scale={10} blur={2.0} far={2} resolution={512} />

        <CarModel activeId={activeId} isInteractive={isInteractive} />
        <CameraRig keyframes={keyframes} />
      </Canvas>
    </div>
  )
}
