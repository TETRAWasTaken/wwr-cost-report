import PartGroup from './PartGroup'

const RED = '#e0102b'
const BLUE = '#1667d6'
const CARBON = '#16171c'
const CARBON_LIGHT = '#212330'
const METAL = '#9aa0aa'
const RUBBER = '#0c0c0e'
const RIM = '#2a2d36'

interface Props {
  activeId: string | null
}

function Wheel({ x, z, accentRim }: { x: number; z: number; accentRim: string }) {
  return (
    <group position={[x, 0.33, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow receiveShadow>
        <torusGeometry args={[0.33, 0.145, 16, 28]} />
        <meshStandardMaterial color={RUBBER} roughness={0.95} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.2, 0.2, 0.22, 20]} />
        <meshStandardMaterial color={RIM} metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.19, 0.015, 8, 20]} />
        <meshStandardMaterial color={accentRim} emissive={accentRim} emissiveIntensity={0.3} metalness={0.4} />
      </mesh>
    </group>
  )
}

function WishboneCorner({ x, z, mirror }: { x: number; z: number; mirror: 1 | -1 }) {
  const innerX = 0.35 * (x >= 0 ? 1 : -1)
  return (
    <group>
      {/* upper + lower wishbone arms (A-shape approximated by two thin cylinders) */}
      {[0.42, 0.26].map((y, i) => (
        <group key={i} position={[0, y, z]}>
          <mesh position={[(x + innerX) / 2, 0, 0.12 * mirror]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.014, 0.014, Math.abs(x - innerX), 8]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[(x + innerX) / 2, 0, -0.12 * mirror]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.014, 0.014, Math.abs(x - innerX), 8]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
      {/* upright */}
      <mesh position={[x, 0.33, z]}>
        <boxGeometry args={[0.06, 0.28, 0.1]} />
        <meshStandardMaterial color={CARBON_LIGHT} metalness={0.5} roughness={0.4} />
      </mesh>
      {/* coilover damper, diagonal */}
      <mesh position={[x * 0.62, 0.55, z - 0.05 * mirror]} rotation={[0.5 * mirror, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.55, 10]} />
        <meshStandardMaterial color="#c7cad1" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  )
}

function BrakeCorner({ x, z, accent }: { x: number; z: number; accent: string }) {
  return (
    <group position={[x, 0.33, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.155, 0.155, 0.018, 24]} />
        <meshStandardMaterial color="#d7dadf" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <boxGeometry args={[0.09, 0.09, 0.05]} />
        <meshStandardMaterial color={accent} metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  )
}

export default function ProceduralCar({ activeId }: Props) {
  const is = (id: string) => activeId === id

  return (
    <group position={[0, 0, 0]}>
      {/* ---------------- CHASSIS & BODY ---------------- */}
      <PartGroup active={is('chassis')} accentColor={RED} position={[0, 0, 0]}>
        {/* main tub */}
        <mesh position={[0, 0.42, 0.15]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.32, 2.3]} />
          <meshStandardMaterial color={CARBON} roughness={0.55} metalness={0.15} />
        </mesh>
        {/* nose taper */}
        <mesh position={[0, 0.36, 1.55]} rotation={[0, 0, 0]}>
          <coneGeometry args={[0.34, 0.9, 4]} />
          <meshStandardMaterial color={CARBON_LIGHT} roughness={0.4} metalness={0.2} />
        </mesh>
        {/* roll hoops */}
        <mesh position={[0, 0.78, -0.55]}>
          <torusGeometry args={[0.34, 0.028, 10, 20, Math.PI]} />
          <meshStandardMaterial color="#0e0e12" metalness={0.6} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.72, 0.55]}>
          <torusGeometry args={[0.3, 0.026, 10, 20, Math.PI]} />
          <meshStandardMaterial color="#0e0e12" metalness={0.6} roughness={0.35} />
        </mesh>
        {/* red pinstripe accents */}
        <mesh position={[0.315, 0.42, 0.15]}>
          <boxGeometry args={[0.01, 0.06, 2.2]} />
          <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.15} />
        </mesh>
        <mesh position={[-0.315, 0.42, 0.15]}>
          <boxGeometry args={[0.01, 0.06, 2.2]} />
          <meshStandardMaterial color={BLUE} emissive={BLUE} emissiveIntensity={0.15} />
        </mesh>
        {/* floor / side impact panels */}
        <mesh position={[0, 0.2, 0.15]}>
          <boxGeometry args={[0.85, 0.03, 2.4]} />
          <meshStandardMaterial color="#0a0a0d" roughness={0.6} />
        </mesh>
      </PartGroup>

      {/* ---------------- POWERTRAIN & DRIVETRAIN ---------------- */}
      <PartGroup active={is('powertrain')} accentColor={BLUE} position={[0, 0, -1.8]}>
        <mesh position={[0, 0.5, 0.05]} castShadow>
          <boxGeometry args={[0.46, 0.5, 0.55]} />
          <meshStandardMaterial color={METAL} metalness={0.75} roughness={0.3} />
        </mesh>
        {/* exhaust */}
        <mesh position={[0.34, 0.42, 0.3]} rotation={[0, 0.3, Math.PI / 2.4]}>
          <cylinderGeometry args={[0.045, 0.06, 0.9, 12]} />
          <meshStandardMaterial color="#dfe2e6" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* diff housing */}
        <mesh position={[0, 0.34, -0.55]}>
          <sphereGeometry args={[0.16, 16, 16]} />
          <meshStandardMaterial color={CARBON_LIGHT} metalness={0.6} roughness={0.35} />
        </mesh>
        {/* half shafts */}
        <mesh position={[0.48, 0.34, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.75, 10]} />
          <meshStandardMaterial color="#c7cad1" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh position={[-0.48, 0.34, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.75, 10]} />
          <meshStandardMaterial color="#c7cad1" metalness={0.8} roughness={0.25} />
        </mesh>
      </PartGroup>

      {/* ---------------- SUSPENSION & STEERING ---------------- */}
      <PartGroup active={is('suspension')} accentColor={RED}>
        <WishboneCorner x={0.9} z={1.65} mirror={1} />
        <WishboneCorner x={-0.9} z={1.65} mirror={-1} />
        <WishboneCorner x={0.85} z={-1.6} mirror={1} />
        <WishboneCorner x={-0.85} z={-1.6} mirror={-1} />
        {/* steering rack */}
        <mesh position={[0, 0.42, 1.15]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.55, 10]} />
          <meshStandardMaterial color="#c7cad1" metalness={0.8} roughness={0.25} />
        </mesh>
      </PartGroup>

      {/* ---------------- BRAKES ---------------- */}
      <PartGroup active={is('brakes')} accentColor={BLUE}>
        <BrakeCorner x={0.9} z={1.65} accent={BLUE} />
        <BrakeCorner x={-0.9} z={1.65} accent={BLUE} />
        <BrakeCorner x={0.85} z={-1.6} accent={RED} />
        <BrakeCorner x={-0.85} z={-1.6} accent={RED} />
      </PartGroup>

      {/* ---------------- ELECTRONICS & DAQ ---------------- */}
      <PartGroup active={is('electronics')} accentColor={RED}>
        {/* dash */}
        <mesh position={[0, 0.62, 0.85]}>
          <boxGeometry args={[0.4, 0.1, 0.12]} />
          <meshStandardMaterial color="#101014" roughness={0.5} />
        </mesh>
        {/* dash LEDs */}
        {[-0.12, 0, 0.12].map((x, i) => (
          <mesh key={i} position={[x, 0.68, 0.91]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshStandardMaterial color={i === 1 ? RED : BLUE} emissive={i === 1 ? RED : BLUE} emissiveIntensity={1} />
          </mesh>
        ))}
        {/* steering wheel */}
        <mesh position={[0, 0.6, 0.95]} rotation={[Math.PI / 2.6, 0, 0]}>
          <torusGeometry args={[0.14, 0.018, 8, 20]} />
          <meshStandardMaterial color="#1a1a1f" roughness={0.6} />
        </mesh>
        {/* wiring harness spine */}
        <mesh position={[0, 0.58, 0.15]}>
          <cylinderGeometry args={[0.012, 0.012, 2.1, 6]} />
          <meshStandardMaterial color="#3a3d46" roughness={0.7} />
        </mesh>
      </PartGroup>

      {/* ---------------- AERODYNAMICS ---------------- */}
      <PartGroup active={is('aero')} accentColor={BLUE}>
        {/* front wing, 3 elements */}
        <group position={[0, 0, 2.55]}>
          {[0.16, 0.09, 0.03].map((y, i) => (
            <mesh key={i} position={[0, y, i * 0.09]}>
              <boxGeometry args={[1.5, 0.018, 0.16]} />
              <meshStandardMaterial color={CARBON} roughness={0.35} metalness={0.2} />
            </mesh>
          ))}
          {[-0.72, 0.72].map((x, i) => (
            <mesh key={i} position={[x, 0.1, 0.04]}>
              <boxGeometry args={[0.02, 0.28, 0.32]} />
              <meshStandardMaterial color={CARBON_LIGHT} roughness={0.4} />
            </mesh>
          ))}
        </group>
        {/* rear wing */}
        <group position={[0, 0, -2.55]}>
          <mesh position={[0, 0.92, 0]}>
            <boxGeometry args={[1.1, 0.02, 0.28]} />
            <meshStandardMaterial color={CARBON} roughness={0.35} metalness={0.2} />
          </mesh>
          {[-0.52, 0.52].map((x, i) => (
            <mesh key={i} position={[x, 0.55, 0]}>
              <boxGeometry args={[0.02, 0.75, 0.3]} />
              <meshStandardMaterial color={CARBON_LIGHT} roughness={0.4} />
            </mesh>
          ))}
          {[-0.22, 0.22].map((x, i) => (
            <mesh key={i} position={[x, 0.62, 0.02]} rotation={[0.15, 0, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 0.7, 8]} />
              <meshStandardMaterial color="#c7cad1" metalness={0.8} roughness={0.25} />
            </mesh>
          ))}
        </group>
        {/* diffuser */}
        <mesh position={[0, 0.16, -2.1]} rotation={[0.25, 0, 0]}>
          <boxGeometry args={[0.75, 0.02, 0.9]} />
          <meshStandardMaterial color={CARBON} roughness={0.4} />
        </mesh>
      </PartGroup>

      {/* ---------------- WHEELS (neutral, always visible) ---------------- */}
      <Wheel x={0.9} z={1.65} accentRim={RED} />
      <Wheel x={-0.9} z={1.65} accentRim={BLUE} />
      <Wheel x={0.85} z={-1.6} accentRim={RED} />
      <Wheel x={-0.85} z={-1.6} accentRim={BLUE} />
    </group>
  )
}
