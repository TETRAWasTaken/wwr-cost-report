import { useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Grid, Environment } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import CarModel from '../Scene/CarModel'

export type CameraPreset = 'iso' | 'front' | 'cockpit' | 'side' | 'rear' | 'top'
export type LightingMood = 'track' | 'studio' | 'cyber'

export interface Hotspot {
  id: string
  title: string
  category: string
  position: [number, number, number]
  spec: string
  description: string
}

export const HOTSPOTS: Hotspot[] = [
  {
    id: 'aero_front',
    title: 'Front Aero Wing',
    category: 'aero',
    position: [0, 0.22, 1.35],
    spec: '1.2 CL Downforce // CFRP Construction',
    description: 'Multi-element carbon-fiber composite front wing with adjustable flaps and endplates for cornering grip.',
  },
  {
    id: 'chassis_cockpit',
    title: 'Cockpit Safety Cell',
    category: 'chassis',
    position: [0, 0.65, 0.15],
    spec: 'AISI 4130 Chromoly // FIA Spec',
    description: 'TIG-welded spaceframe chassis exceeding torsional stiffness targets with integrated side-impact structures.',
  },
  {
    id: 'engine_powertrain',
    title: 'KTM 390 Powertrain',
    category: 'engine',
    position: [0, 0.42, -0.65],
    spec: '43.5 BHP @ 9000 RPM // Custom ECU',
    description: 'Single-cylinder 373cc engine with tuned intake plenum, 4-2-1 lightweight exhaust, and dynamic fuel mapping.',
  },
  {
    id: 'suspension_front',
    title: 'Pushrod Suspension',
    category: 'suspension',
    position: [0.45, 0.38, 0.40],
    spec: 'Unequal Length A-Arms // 4-Way Adjustable',
    description: 'Double wishbone suspension with CNC machined 7075-T6 aluminum uprights and pushrod-actuated coilovers.',
  },
  {
    id: 'brakes_corner',
    title: 'High-Friction Brakes',
    category: 'brakes',
    position: [0.55, 0.25, 0.40],
    spec: 'Wilwood 4-Piston Calipers // Drilled Rotors',
    description: 'Dual hydraulic circuit with adjustable brake bias bar, laser-cut floating stainless steel rotors.',
  },
  {
    id: 'aero_rear',
    title: 'High-Downforce Rear Wing',
    category: 'aero',
    position: [0, 1.05, -1.35],
    spec: 'Dual-Element Aerofoil // Gurney Flap',
    description: 'Generates up to 320N downforce at 80 km/h with low aerodynamic drag and chassis-mounted uprights.',
  },
]

const PRESET_COORDS: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  iso: { pos: [2.9, 1.45, 2.7], target: [0, 0.45, 0.0] },
  front: { pos: [0.0, 0.85, 3.2], target: [0, 0.42, 0.9] },
  cockpit: { pos: [0.85, 1.25, 0.25], target: [0, 0.55, 0.1] },
  side: { pos: [3.4, 0.75, 0.0], target: [0, 0.45, 0.0] },
  rear: { pos: [-1.8, 1.45, -2.6], target: [0, 0.60, -0.6] },
  top: { pos: [0.05, 4.8, 0.0], target: [0, 0.35, 0.0] },
}

function CameraController({
  preset,
  autoRotate,
  controlsRef,
}: {
  preset: CameraPreset
  autoRotate: boolean
  controlsRef: React.RefObject<OrbitControlsImpl>
}) {
  const { camera } = useThree()
  const targetPos = useRef(new THREE.Vector3(...PRESET_COORDS[preset].pos))
  const targetLook = useRef(new THREE.Vector3(...PRESET_COORDS[preset].target))
  const isTransitioning = useRef(false)

  useEffect(() => {
    targetPos.current.set(...PRESET_COORDS[preset].pos)
    targetLook.current.set(...PRESET_COORDS[preset].target)
    isTransitioning.current = true
  }, [preset])

  useFrame((_, delta) => {
    if (!controlsRef.current) return

    controlsRef.current.autoRotate = autoRotate
    controlsRef.current.autoRotateSpeed = 1.2

    if (isTransitioning.current) {
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPos.current.x, 4.5, delta)
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPos.current.y, 4.5, delta)
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPos.current.z, 4.5, delta)

      controlsRef.current.target.x = THREE.MathUtils.damp(controlsRef.current.target.x, targetLook.current.x, 5.0, delta)
      controlsRef.current.target.y = THREE.MathUtils.damp(controlsRef.current.target.y, targetLook.current.y, 5.0, delta)
      controlsRef.current.target.z = THREE.MathUtils.damp(controlsRef.current.target.z, targetLook.current.z, 5.0, delta)
      controlsRef.current.update()

      // Stop damping when close enough to avoid fighting orbit controls
      if (
        camera.position.distanceTo(targetPos.current) < 0.04 &&
        controlsRef.current.target.distanceTo(targetLook.current) < 0.04
      ) {
        isTransitioning.current = false
      }
    }
  })

  return null
}

function HotspotPin({
  hotspot,
  isSelected,
  onClick,
}: {
  hotspot: Hotspot
  isSelected: boolean
  onClick: (h: Hotspot) => void
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime() * 2
      meshRef.current.scale.setScalar(isSelected ? 1.35 + Math.sin(t * 2) * 0.15 : 1 + Math.sin(t) * 0.1)
    }
  })

  return (
    <group position={hotspot.position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onClick(hotspot)
        }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color={isSelected ? '#ff1436' : '#ffffff'}
          emissive={isSelected ? '#ff1436' : '#e0102b'}
          emissiveIntensity={isSelected ? 1.5 : 0.8}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <ringGeometry args={[0.06, 0.08, 24]} />
        <meshBasicMaterial
          color={isSelected ? '#ff1436' : '#ffffff'}
          transparent
          opacity={isSelected ? 0.9 : 0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}

interface StageProps {
  activeCategory: string | null
  preset: CameraPreset
  autoRotate: boolean
  lightingMood: LightingMood
  selectedHotspot: Hotspot | null
  showHotspots: boolean
  onSelectHotspot: (h: Hotspot | null) => void
}

export default function CarShowcaseCanvas({
  activeCategory,
  preset,
  autoRotate,
  lightingMood,
  selectedHotspot,
  showHotspots,
  onSelectHotspot,
}: StageProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null)

  const moodConfig = {
    track: {
      bg: '#050507',
      ambient: 0.45,
      mainLight: '#ffffff',
      mainIntensity: 1.8,
      rimRed: '#ff1436',
      rimRedIntensity: 28,
      rimBlue: '#800010',
      rimBlueIntensity: 15,
      gridCell: '#1b1c22',
      gridSection: '#3b0d14',
    },
    studio: {
      bg: '#090a0d',
      ambient: 0.7,
      mainLight: '#ffffff',
      mainIntensity: 2.2,
      rimRed: '#e0102b',
      rimRedIntensity: 12,
      rimBlue: '#c4d4f2',
      rimBlueIntensity: 16,
      gridCell: '#21242e',
      gridSection: '#484d5e',
    },
    cyber: {
      bg: '#040508',
      ambient: 0.35,
      mainLight: '#eef2ff',
      mainIntensity: 1.5,
      rimRed: '#ff003c',
      rimRedIntensity: 35,
      rimBlue: '#00f0ff',
      rimBlueIntensity: 28,
      gridCell: '#161924',
      gridSection: '#ff1436',
    },
  }[lightingMood]

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      camera={{ fov: 36, near: 0.1, far: 50, position: PRESET_COORDS.iso.pos }}
      onPointerMissed={() => onSelectHotspot(null)}
    >
      <color attach="background" args={[moodConfig.bg]} />
      <fog attach="fog" args={[moodConfig.bg, 8, 22]} />

      <ambientLight intensity={moodConfig.ambient} />
      <directionalLight
        position={[4, 7, 4]}
        intensity={moodConfig.mainIntensity}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
        color={moodConfig.mainLight}
      />
      <directionalLight position={[-4, 5, -3]} intensity={0.8} color="#dbe4ff" />

      {/* Rim lights */}
      <pointLight
        position={[-4.5, 2.2, -2]}
        intensity={moodConfig.rimRedIntensity}
        color={moodConfig.rimRed}
        distance={12}
        decay={2}
      />
      <pointLight
        position={[4.5, 2.0, 3]}
        intensity={moodConfig.rimBlueIntensity}
        color={moodConfig.rimBlue}
        distance={12}
        decay={2}
      />
      <pointLight position={[0, 4.5, 0]} intensity={10} color="#ffffff" distance={10} decay={2} />

      <Environment preset="city" environmentIntensity={0.7} />

      {/* Grid Floor */}
      <Grid
        position={[0, 0.001, 0]}
        args={[40, 40]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor={moodConfig.gridCell}
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor={moodConfig.gridSection}
        fadeDistance={18}
        fadeStrength={1.5}
        infiniteGrid
      />
      <ContactShadows position={[0, 0, 0]} opacity={0.7} scale={10} blur={2.0} far={2} resolution={512} />

      {/* The 3D Car Model */}
      <CarModel activeId={activeCategory} isInteractive={false} />

      {/* Interactive 3D Hotspot Markers */}
      {showHotspots &&
        HOTSPOTS.map((hotspot) => (
          <HotspotPin
            key={hotspot.id}
            hotspot={hotspot}
            isSelected={selectedHotspot?.id === hotspot.id}
            onClick={onSelectHotspot}
          />
        ))}

      <CameraController preset={preset} autoRotate={autoRotate} controlsRef={controlsRef} />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.06}
        minDistance={1.6}
        maxDistance={6.5}
        maxPolarAngle={Math.PI / 2 + 0.04}
      />
    </Canvas>
  )
}
