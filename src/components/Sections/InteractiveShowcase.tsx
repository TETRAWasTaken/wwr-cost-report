export default function InteractiveShowcase() {
  const handleResetCamera = () => {
    window.dispatchEvent(new CustomEvent('reset-3d-camera'))
  }

  const handleScrollToSummary = () => {
    const el = document.getElementById('summary')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="interactive" className="scene scene--interactive" aria-label="Interactive 3D Car Model">
      <div className="interactive-stage-hud glass animate-fade-in">
        <div className="stage-hud__badge">
          <span className="stage-hud__pulse-dot" />
          <span className="stage-hud__tag">3D INTERACTIVE SHOWROOM</span>
        </div>

        <div className="stage-hud__guidance">
          <span className="guidance-item">🖐️ <strong>Drag</strong> to rotate 360°</span>
          <span className="guidance-dot">&bull;</span>
          <span className="guidance-item">↕️ <strong>Drag vertical</strong> to tilt</span>
          <span className="guidance-dot">&bull;</span>
          <span className="guidance-item">📜 <strong>Scroll</strong> to navigate</span>
        </div>

        <div className="stage-hud__actions">
          <button
            className="hud-action-btn hud-action-btn--reset"
            onClick={handleResetCamera}
            title="Reset camera to default view"
          >
            ↺ Reset View
          </button>
          <button
            className="hud-action-btn hud-action-btn--summary"
            onClick={handleScrollToSummary}
            title="Scroll back up to Cost Summary"
          >
            ↑ Cost Summary
          </button>
        </div>
      </div>
    </section>
  )
}
