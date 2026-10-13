import { grandTotal, formatINR, categories } from '../../data/costData'

interface Props {
  onNavigateToCostReport: () => void
}

export default function CostReportCTA({ onNavigateToCostReport }: Props) {
  const totalCost = grandTotal()
  const totalParts = categories.reduce((sum, c) => sum + c.parts.length, 0)

  return (
    <section className="cost-cta-section" aria-label="Cost Report Portal">
      <div className="cost-cta-container">
        <div className="cost-cta-card glass">
          <div className="cost-cta-bg-glow" />

          <div className="cost-cta-header">
            <div className="cost-cta-badge">
              <span className="live-dot" />
              <span>OFFICIAL SUPRA 2026 AUDIT COMPLIANT</span>
            </div>
            <h2 className="cost-cta-title">
              EXPLORE THE COMPLETE <span className="title-red">COST & MANUFACTURING REPORT</span>
            </h2>
            <p className="cost-cta-desc">
              Full BOM (Bill of Materials), process costs, tooling investments, labor hours, and interactive 3D sector inspection for all 9 vehicle assemblies.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="cost-cta-metrics">
            <div className="cta-metric">
              <span className="cta-metric-label">TOTAL VEHICLE COST</span>
              <span className="cta-metric-val">{formatINR(totalCost)}</span>
            </div>
            <div className="cta-metric">
              <span className="cta-metric-label">AUDITED BOM SECTORS</span>
              <span className="cta-metric-val">09 SECTORS</span>
            </div>
            <div className="cta-metric">
              <span className="cta-metric-label">DOCUMENTED PARTS</span>
              <span className="cta-metric-val">{totalParts} COMPONENTS</span>
            </div>
          </div>

          {/* Big CTA Button */}
          <div className="cost-cta-action">
            <button
              className="cost-cta-launch-btn"
              onClick={() => onNavigateToCostReport()}
            >
              <span className="launch-btn-pulse" />
              <span className="launch-btn-label">LAUNCH FULL COST REPORT EXPERIENCE</span>
              <span className="launch-btn-arrow">➔</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
