interface Props {
  onNavigateToCostReport: () => void
}

export default function HeroSection({ onNavigateToCostReport }: Props) {
  const scrollTo3D = () => {
    const el = document.getElementById('car-showcase')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="overview" className="home-hero-section" aria-label="Team Overview">
      {/* Background motorsport grid traces */}
      <div className="hero-bg-fx">
        <div className="hero-racing-line hero-racing-line--red" />
        <div className="hero-racing-line hero-racing-line--white" />
        <div className="hero-grid-mesh" />
        <div className="hero-speed-particles" />
      </div>

      <div className="home-hero-content">
        {/* Eyebrow badge */}
        <div className="hero-eyebrow-container animate-fade-in">
          <div className="hero-status-pill">
            <span className="hero-radar-dot" />
            <span className="hero-status-text">WWR STUDENT CHAPTER &middot; SIT PUNE</span>
          </div>
          <span className="hero-telemetry-tag">// FORMULA STUDENT &middot; ELEANOR 3.0 (KTM RC 390)</span>
        </div>

        {/* Primary Headline */}
        <div className="hero-headline-block">
          <div className="hero-car-code">FLAGSHIP CAR: ELEANOR 3.0 // CLASS 1 COMBUSTION</div>
          <h1 className="hero-main-title">
            WRENCH WIELDERS <span className="hero-accent-red">RACING</span>
          </h1>
          <p className="hero-tagline">
            The official Formula Student team of Symbiosis Institute of Technology, Pune. Designing, manufacturing, and fabricating open-wheel, single-seater race cars with custom-built parts capable of achieving peak competitive performance.
          </p>
        </div>

        {/* Hero Actions */}
        <div className="hero-actions-row">
          <button
            className="hero-primary-btn"
            onClick={() => onNavigateToCostReport()}
          >
            <span className="hero-btn-glow" />
            <span className="hero-btn-label">VIEW 2026 COST REPORT</span>
            <span className="hero-btn-arrow">➔</span>
          </button>

          <button className="hero-secondary-btn" onClick={scrollTo3D}>
            <span className="hero-btn-icon">🕹️</span>
            <span className="hero-btn-label">INTERACTIVE 3D CAR</span>
          </button>
        </div>

        {/* Live Telemetry KPI Bar */}
        <div className="hero-telemetry-strip glass">
          <div className="telemetry-kpi">
            <span className="kpi-label">POWERTRAIN</span>
            <div className="kpi-value-row">
              <span className="kpi-num">RC 390</span>
              <span className="kpi-unit">KTM</span>
            </div>
            <span className="kpi-sub">43.5 BHP Single Cylinder</span>
          </div>

          <div className="telemetry-divider" />

          <div className="telemetry-kpi">
            <span className="kpi-label">CHASSIS & BODY</span>
            <div className="kpi-value-row">
              <span className="kpi-num">LIGHTEST</span>
              <span className="kpi-unit">BODY</span>
            </div>
            <span className="kpi-sub">Benchmark Indian FS aero</span>
          </div>

          <div className="telemetry-divider" />

          <div className="telemetry-kpi">
            <span className="kpi-label">INNOVATION</span>
            <div className="kpi-value-row">
              <span className="kpi-num">CUSTOM</span>
              <span className="kpi-unit">PLATE</span>
            </div>
            <span className="kpi-sub">Engineered rigid backplate</span>
          </div>

          <div className="telemetry-divider" />

          <div className="telemetry-kpi">
            <span className="kpi-label">STUDENT CHAPTER</span>
            <div className="kpi-value-row">
              <span className="kpi-num">25+</span>
              <span className="kpi-unit">MEMBERS</span>
            </div>
            <span className="kpi-sub">Multidisciplinary team</span>
          </div>
        </div>
      </div>
    </section>
  )
}
