import { useMemo } from 'react'
import { categories, categoryTotal, grandTotal, grandMaterialTotal, grandProcessTotal, grandToolingTotal, formatINR, TEAM } from '../../data/costData'
import { useCountUp } from '../../hooks/useCountUp'
import { useScrollTimeline } from '../../hooks/scrollStore'

export default function Summary() {
  const { index, frac } = useScrollTimeline()
  const total = grandTotal()
  const matTotal = grandMaterialTotal()
  const procTotal = grandProcessTotal()
  const toolTotal = grandToolingTotal()

  const { ref, value } = useCountUp(total, 2000)
  const max = Math.max(...categories.map(categoryTotal))

  const materialPct = ((matTotal / total) * 100).toFixed(1)
  const processPct = ((procTotal / total) * 100).toFixed(1)
  const toolingPct = ((toolTotal / total) * 100).toFixed(1)

  const handleResetCamera = () => {
    window.dispatchEvent(new CustomEvent('reset-3d-camera'))
  }

  const handleScrollToInteractive = () => {
    const el = document.getElementById('interactive')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  // Smooth cinematic dissolve calculation as the user scrolls into the hand-usable 3D model section (index 11)
  const dissolveStyle = useMemo<React.CSSProperties>(() => {
    if (index === 10) {
      // User is scrolling from Summary (index 10) down to Interactive (index 11)
      const p = Math.min(1, Math.max(0, frac * 1.5))
      const opacity = Math.max(0, 1 - p)
      const translateY = -p * 50
      const scale = 1 - p * 0.06
      const blur = p * 12

      return {
        opacity,
        transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
        filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        pointerEvents: p > 0.35 ? 'none' : 'auto',
        visibility: opacity <= 0.01 ? 'hidden' : 'visible',
        transition: 'opacity 0.06s linear, transform 0.06s linear',
      }
    } else if (index >= 11) {
      // Completely dissolved when reaching the hand-usable model
      return {
        opacity: 0,
        transform: 'translate3d(0, -60px, 0) scale(0.94)',
        filter: 'blur(14px)',
        pointerEvents: 'none',
        visibility: 'hidden',
      }
    }
    return {
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1)',
      pointerEvents: 'auto',
      visibility: 'visible',
    }
  }, [index, frac])

  return (
    <section id="summary" className="scene scene--summary">
      <div className="summary-panel glass" ref={ref} style={dissolveStyle}>
        <div className="summary-inspect-header">
          <div className="inspect-pill">
            <span className="inspect-pill__dot" />
            <span className="inspect-pill__text">OFFICIAL BOM SUMMARY</span>
          </div>
          <div className="inspect-header-actions">
            <button
              className="inspect-action-btn"
              onClick={handleResetCamera}
              title="Reset 3D camera to default overview"
            >
              ↺ Reset View
            </button>
            <button
              className="inspect-action-btn inspect-action-btn--highlight"
              onClick={handleScrollToInteractive}
              title="Scroll directly to 3D interactive model"
            >
              🖐️ 3D Model Tour ↓
            </button>
          </div>
        </div>

        <span className="eyebrow">
          <span className="eyebrow__bar" /> {TEAM.competition} {TEAM.year} COST AUDIT
        </span>
        <h2 className="summary-panel__title">Cost Breakdown & Analysis</h2>

        <div className="summary-split-cards">
          <div className="split-card">
            <span className="split-card__pct">{materialPct}%</span>
            <span className="split-card__label">Total Material</span>
            <span className="split-card__val">{formatINR(matTotal)}</span>
          </div>
          <div className="split-card">
            <span className="split-card__pct">{processPct}%</span>
            <span className="split-card__label">Process & Labour</span>
            <span className="split-card__val">{formatINR(procTotal)}</span>
          </div>
          <div className="split-card">
            <span className="split-card__pct">{toolingPct}%</span>
            <span className="split-card__label">Total Tooling</span>
            <span className="split-card__val">{formatINR(toolTotal)}</span>
          </div>
        </div>

        <div className="summary-chart">
          {categories.map((c) => {
            const t = categoryTotal(c)
            const pct = (t / max) * 100
            const shareOfVehicle = ((t / total) * 100).toFixed(1)
            return (
              <div className="summary-chart__row" key={c.id}>
                <span className="summary-chart__label">
                  <span className="summary-chart__sector">{c.sector}</span>
                  {c.name}
                </span>
                <div className="summary-chart__track">
                  <div
                    className={`summary-chart__bar accent-${c.accent}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="summary-chart__values">
                  <span className="summary-chart__share">{shareOfVehicle}%</span>
                  <span className="summary-chart__value">{formatINR(t)}</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="summary-total">
          <div className="summary-total__meta">
            <span className="summary-total__sub">{TEAM.name} &middot; {TEAM.university} &middot; {TEAM.car}</span>
            <span className="summary-total__label">Total Vehicle Cost</span>
          </div>
          <span className="summary-total__value">{formatINR(value)}</span>
        </div>

        <footer className="summary-footer">
          <p>
            Prepared by <strong>{TEAM.name}</strong> ({TEAM.university}) for the <strong>{TEAM.event}</strong>.
            Report reflects certified BOM values across materials, manufacturing processes, fasteners, and tooling
            per the official Formula Student / SUPRA Cost Event rules.
          </p>
        </footer>
      </div>
    </section>
  )
}
