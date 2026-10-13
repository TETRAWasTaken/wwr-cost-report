import { useState } from 'react'
import CarShowcaseCanvas, {
  type CameraPreset,
  type LightingMood,
  type Hotspot,
} from './CarShowcaseCanvas'

interface Props {
  onNavigateToCostReport: (categoryFilter?: string) => void
}

const SUBSYSTEM_FILTERS = [
  { id: null, label: 'FULL BUILD' },
  { id: 'aero', label: 'AERODYNAMICS' },
  { id: 'chassis', label: 'CHASSIS & FRAME' },
  { id: 'engine', label: 'POWERTRAIN' },
  { id: 'suspension', label: 'SUSPENSION' },
  { id: 'brakes', label: 'BRAKES & WHEELS' },
]

const CAMERA_PRESETS: { id: CameraPreset; label: string; icon: string }[] = [
  { id: 'iso', label: 'Iso 3/4', icon: '📐' },
  { id: 'front', label: 'Front Wing', icon: '🏎️' },
  { id: 'cockpit', label: 'Cockpit', icon: '💺' },
  { id: 'side', label: 'Sidepod', icon: '↔️' },
  { id: 'rear', label: 'Rear Wing', icon: '🏁' },
  { id: 'top', label: 'Top Down', icon: '⬇️' },
]

export default function InteractiveCarShowcase({ onNavigateToCostReport }: Props) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [preset, setPreset] = useState<CameraPreset>('iso')
  const [autoRotate, setAutoRotate] = useState(false)
  const [lightingMood, setLightingMood] = useState<LightingMood>('track')
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null)
  const [showHotspots, setShowHotspots] = useState(true)

  const handlePresetChange = (newPreset: CameraPreset) => {
    setPreset(newPreset)
    setAutoRotate(false)
  }

  const handleCategoryFilter = (catId: string | null) => {
    setActiveCategory(catId)
  }

  const handleToggleAutoRotate = () => {
    setAutoRotate((prev) => !prev)
  }

  const handleSelectHotspot = (h: Hotspot | null) => {
    setSelectedHotspot(h)
    if (h) {
      setActiveCategory(h.category)
    }
  }

  return (
    <section id="car-showcase" className="showcase-section" aria-label="Interactive 3D Car Showcase">
      <div className="showcase-container">
        {/* Section Header */}
        <div className="showcase-header">
          <div className="showcase-eyebrow">
            <span className="live-dot" />
            <span className="eyebrow-text">INTERACTIVE 3D CAD & TELEMETRY LAB</span>
          </div>
          <h2 className="showcase-title">
            ELEANOR 3.0 <span className="title-red">SPECIMEN</span>
          </h2>
          <p className="showcase-subtitle">
            Manipulate the real 3D competition vehicle in real time. Rotate, zoom, inspect subsystems, and interrogate critical engineering telemetry nodes.
          </p>
        </div>

        {/* 3D Viewport Box */}
        <div className="showcase-viewport-box glass">
          {/* Top HUD Toolbar */}
          <div className="showcase-hud-top">
            <div className="hud-badge-group">
              <span className="hud-chip">CAR: ELEANOR 3.0</span>
              <span className="hud-chip hud-chip--red">KTM RC 390</span>
              <span className="hud-chip hud-chip--dim">WWR STUDENT CHAPTER</span>
            </div>

            {/* Lighting Mood Pills */}
            <div className="hud-lighting-controls">
              <span className="hud-label">LIGHTING:</span>
              {(['track', 'studio', 'cyber'] as LightingMood[]).map((mood) => (
                <button
                  key={mood}
                  className={`hud-pill-btn ${lightingMood === mood ? 'is-active' : ''}`}
                  onClick={() => setLightingMood(mood)}
                >
                  {mood.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* WebGL Canvas Viewport */}
          <div className="showcase-canvas-wrapper">
            <CarShowcaseCanvas
              activeCategory={activeCategory}
              preset={preset}
              autoRotate={autoRotate}
              lightingMood={lightingMood}
              selectedHotspot={selectedHotspot}
              showHotspots={showHotspots}
              onSelectHotspot={handleSelectHotspot}
            />

            {/* Interaction Help Overlay */}
            <div className="showcase-hint">
              <span>🖐️ Drag 360°</span>
              <span className="hint-divider">/</span>
              <span>🔍 Scroll Zoom</span>
              <span className="hint-divider">/</span>
              <span>🔴 Click Hotspot Pins</span>
            </div>

            {/* Selected Hotspot Flyout Card */}
            {selectedHotspot && (
              <div className="hotspot-flyout glass animate-fade-in">
                <button
                  className="hotspot-close-btn"
                  onClick={() => setSelectedHotspot(null)}
                  aria-label="Close hotspot detail"
                >
                  &times;
                </button>
                <div className="hotspot-tag">TELEMETRY HOTSPOT // {selectedHotspot.category.toUpperCase()}</div>
                <h4 className="hotspot-title">{selectedHotspot.title}</h4>
                <div className="hotspot-spec-badge">{selectedHotspot.spec}</div>
                <p className="hotspot-desc">{selectedHotspot.description}</p>
                <div className="hotspot-actions">
                  <button
                    className="hotspot-inspect-btn"
                    onClick={() => onNavigateToCostReport(selectedHotspot.category)}
                  >
                    View in Cost Report ➔
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom HUD Controls Bar */}
          <div className="showcase-hud-bottom">
            {/* Camera Angle Presets */}
            <div className="hud-control-group">
              <span className="hud-label">ANGLES:</span>
              <div className="hud-btn-row">
                {CAMERA_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    className={`hud-camera-btn ${preset === p.id && !autoRotate ? 'is-active' : ''}`}
                    onClick={() => handlePresetChange(p.id)}
                  >
                    <span>{p.icon}</span>
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Subsystem Filters */}
            <div className="hud-control-group">
              <span className="hud-label">SUBSYSTEM HIGHLIGHT:</span>
              <div className="hud-btn-row">
                {SUBSYSTEM_FILTERS.map((s) => (
                  <button
                    key={s.label}
                    className={`hud-subsystem-btn ${activeCategory === s.id ? 'is-active' : ''}`}
                    onClick={() => handleCategoryFilter(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stage Options */}
            <div className="hud-control-group hud-control-group--actions">
              <button
                className={`hud-action-toggle ${autoRotate ? 'is-active' : ''}`}
                onClick={handleToggleAutoRotate}
                title="Toggle smooth 360 auto turntable rotation"
              >
                🔄 {autoRotate ? 'PAUSE ROTATION' : 'AUTO ROTATE'}
              </button>
              <button
                className={`hud-action-toggle ${showHotspots ? 'is-active' : ''}`}
                onClick={() => setShowHotspots((v) => !v)}
                title="Toggle interactive 3D pins"
              >
                📍 {showHotspots ? 'HIDE PINS' : 'SHOW PINS'}
              </button>
              <button
                className="hud-action-toggle hud-action-toggle--reset"
                onClick={() => {
                  setPreset('iso')
                  setActiveCategory(null)
                  setSelectedHotspot(null)
                  setAutoRotate(false)
                }}
                title="Reset camera and subsystems"
              >
                ↺ RESET STAGE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
