import { categories, TEAM, grandTotal, grandMaterialTotal, grandProcessTotal, grandToolingTotal, formatINR } from '../../data/costData'

export default function Hero() {
  const totalParts = categories.reduce((s, c) => s + c.parts.reduce((s2, p) => s2 + p.qty, 0), 0)

  return (
    <section id="hero" className="scene scene--hero">
      <div className="hero__panel glass">
        <span className="eyebrow">
          <span className="eyebrow__bar" /> {TEAM.university.toUpperCase()} &middot; {TEAM.season}
        </span>
        <h1 className="hero__title">
          {TEAM.car} <span className="hero__title-sub">{TEAM.name.toUpperCase()} &middot; {TEAM.competition} COST REPORT</span>
        </h1>
        <p className="hero__blurb">
          Comprehensive Bill of Materials (BOM) & manufacturing cost analysis for {TEAM.name}'s
          formula race car entry at {TEAM.competition} {TEAM.year}. Every assembly, purchased component,
          raw material, and machining process mapped directly onto the 3D vehicle model.
        </p>

        <div className="hero__stats">
          <div className="hero__stat hero__stat--highlight">
            <span className="hero__stat-value">{formatINR(grandTotal())}</span>
            <span className="hero__stat-label">Total Vehicle Cost</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">{formatINR(grandMaterialTotal())}</span>
            <span className="hero__stat-label">Material Cost</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">{formatINR(grandProcessTotal())}</span>
            <span className="hero__stat-label">Process & Labour</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">{formatINR(grandToolingTotal())}</span>
            <span className="hero__stat-label">Tooling Cost</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">{categories.length}</span>
            <span className="hero__stat-label">Commodity Areas</span>
          </div>
          <div className="hero__stat">
            <span className="hero__stat-value">{totalParts}</span>
            <span className="hero__stat-label">BOM Part Count</span>
          </div>
        </div>

        <div className="hero__scrollcue">
          <span className="hero__scrollcue-line" />
          SCROLL TO EXPLORE SUBSYSTEMS
        </div>
      </div>
    </section>
  )
}
