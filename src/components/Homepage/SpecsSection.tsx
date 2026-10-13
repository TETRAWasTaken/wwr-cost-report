import { useState } from 'react'

interface SpecCategory {
  id: string
  title: string
  icon: string
  items: { label: string; value: string; detail: string }[]
}

const SPEC_DATA: SpecCategory[] = [
  {
    id: 'powertrain',
    title: 'POWERTRAIN & DRIVETRAIN',
    icon: '⚡',
    items: [
      { label: 'Engine', value: 'KTM RC 390 Single Cylinder', detail: 'Liquid-cooled 4-stroke DOHC 4-valve race tuned' },
      { label: 'Bore & Stroke', value: '89 mm x 60 mm', detail: 'High revving oversquare architecture' },
      { label: 'Compression Ratio', value: '12.6:1', detail: 'Engineered for 93+ Octane race fuel' },
      { label: 'Power Output', value: '43.5 BHP @ 9,000 RPM', detail: 'Custom intake runner & map calibration' },
      { label: 'Peak Torque', value: '37 Nm @ 7,000 RPM', detail: 'Flat mid-range torque curve for corner exit' },
      { label: 'Transmission', value: '6-Speed Sequential', detail: 'Custom pneumatically actuated paddle shifter' },
      { label: 'Final Drive', value: 'Drexler LSD / 520 Chain', detail: 'Limited slip differential with adjustable preload' },
    ],
  },
  {
    id: 'chassis',
    title: 'CHASSIS & SAFETY',
    icon: '🛡️',
    items: [
      { label: 'Chassis Type', value: 'Spaceframe Truss', detail: 'TIG-welded seamless steel tubing' },
      { label: 'Custom Backplate', value: 'Engineered Formula Backplate', detail: 'Custom designed by WWR team members for optimal rigidity' },
      { label: 'Bodywork Construction', value: 'Ultra-Lightweight Bodywork', detail: 'Among the lightest bodyworks in the Indian Formula Student space' },
      { label: 'Material', value: 'AISI 4130 Chromoly', detail: 'High strength-to-weight metallurgical alloy' },
      { label: 'Torsional Rigidity', value: '1,420 Nm / degree', detail: 'FEA optimized triangulation nodes' },
      { label: 'Driver Ergonomics', value: 'Carbon Shell Seat', detail: '20° reclined custom bead-seat driver insert' },
    ],
  },
  {
    id: 'suspension',
    title: 'SUSPENSION & STEERING',
    icon: '⚙️',
    items: [
      { label: 'Geometry', value: 'Double Unequal A-Arms', detail: 'Independent pushrod-actuated front and rear' },
      { label: 'Uprights', value: 'CNC 7075-T6 Billet', detail: 'Ultra-lightweight high-stress aircraft aluminum' },
      { label: 'Dampers', value: 'Öhlins TTX25 MkII', detail: '2-way independent bump & rebound adjustability' },
      { label: 'Steering Mechanism', value: 'Rack & Pinion (110°)', detail: 'Direct ratio without power assistance' },
      { label: 'Track Width', value: 'Front: 1220mm / Rear: 1180mm', detail: 'Engineered for tight autocross agility' },
      { label: 'Wheelbase', value: '1550 mm', detail: 'Optimal weight distribution 47:53 rear-bias' },
    ],
  },
  {
    id: 'aero',
    title: 'AERODYNAMICS & CFD',
    icon: '💨',
    items: [
      { label: 'Configuration', value: 'Full Aerodynamics Package', detail: 'Front wing, sidepod undertrays, rear wing' },
      { label: 'Material', value: 'CFRP Pre-preg', detail: 'Autoclave cured carbon fiber with foam core' },
      { label: 'Lift Coefficient (CL)', value: '-1.85', detail: 'Validated across 300+ ANSYS CFD iterations' },
      { label: 'Drag Coefficient (CD)', value: '0.88', detail: 'Optimized L/D ratio for Formula Student tracks' },
      { label: 'Downforce @ 60 km/h', value: '180 N', detail: 'Substantial low-speed grip increase' },
      { label: 'Underfloor', value: 'Diffuser with Gurney', detail: 'Ground effect venturi expansion tunnels' },
    ],
  },
]

export default function SpecsSection() {
  const [activeTab, setActiveTab] = useState(SPEC_DATA[0].id)

  const currentCategory = SPEC_DATA.find((c) => c.id === activeTab) || SPEC_DATA[0]

  return (
    <section id="specs" className="specs-section" aria-label="Vehicle Specifications">
      <div className="specs-container">
        {/* Header */}
        <div className="specs-header">
          <div className="specs-eyebrow">
            <span className="live-dot" />
            <span className="eyebrow-text">ENGINEERING TELEMETRY MATRIX</span>
          </div>
          <h2 className="specs-title">
            TECHNICAL <span className="title-red">SPECIFICATIONS</span>
          </h2>
          <p className="specs-subtitle">
            Every millimeter and gram of Eleanor 3.0 is engineered and calculated to extract maximum apex velocity within Formula Student regulations.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="specs-tabs-row">
          {SPEC_DATA.map((cat) => (
            <button
              key={cat.id}
              className={`spec-tab-btn ${activeTab === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveTab(cat.id)}
            >
              <span className="spec-tab-icon">{cat.icon}</span>
              <span className="spec-tab-label">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Tab Content Grid */}
        <div className="specs-grid glass animate-fade-in">
          {currentCategory.items.map((item, idx) => (
            <div key={idx} className="spec-card">
              <div className="spec-card-index">0{idx + 1} //</div>
              <div className="spec-card-label">{item.label}</div>
              <div className="spec-card-value">{item.value}</div>
              <div className="spec-card-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
