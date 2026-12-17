import { TEAM } from '../../data/costData'
import logoImg from '../../assets/Text_RB_Logo.png'

interface Props {
  onNavigateToCostReport: () => void
}

export default function HomeFooter({ onNavigateToCostReport }: Props) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="home-footer">
      <div className="footer-top-racing-stripe" />
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-brand-col">
            <div className="footer-brand-header">
              <img src={logoImg} alt={TEAM.name} className="footer-logo-img" />
            </div>
            <p className="footer-desc">
              {TEAM.description}
            </p>
            <div className="footer-car-badge">CAR: {TEAM.car} &middot; {TEAM.engine} &middot; {TEAM.location}</div>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">NAVIGATION</h4>
            <ul className="footer-list">
              <li>
                <a href="#overview">Overview</a>
              </li>
              <li>
                <a href="#car-showcase">3D Car Model</a>
              </li>
              <li>
                <a href="#specs">Telemetry & Specs</a>
              </li>
              {/* Temporarily disabled with About WWR & Sponsors sections
              <li>
                <a href="#team">Team & Drivers</a>
              </li>
              <li>
                <a href="#sponsors">Partners & Sponsors</a>
              </li>
              */}
              <li>
                <a href="#feedback">Feedback & Suggestions</a>
              </li>
            </ul>
          </div>

          {/* Cost Report & Docs */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">ENGINEERING DOCS</h4>
            <ul className="footer-list">
              <li>
                <button className="footer-text-btn" onClick={onNavigateToCostReport}>
                  ★ Full 2026 Cost Report ➔
                </button>
              </li>
              <li>
                <span className="footer-placeholder-link">BOM Subsystem Breakdown</span>
              </li>
              <li>
                <span className="footer-placeholder-link">Structural Equivalency (SES)</span>
              </li>
              <li>
                <span className="footer-placeholder-link">Design Spec Sheet</span>
              </li>
            </ul>
          </div>

          {/* Telemetry Status */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">PADDOCK STATUS</h4>
            <div className="footer-status-box glass">
              <div className="status-row">
                <span className="status-label">RACE MODE:</span>
                <span className="status-val status-val--green">ARMED</span>
              </div>
              <div className="status-row">
                <span className="status-label">SEASON:</span>
                <span className="status-val">SUPRA 2026</span>
              </div>
              <div className="status-row">
                <span className="status-label">SERVER TIME:</span>
                <span className="status-val status-mono">ONLINE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-row">
          <div className="footer-copy">
            &copy; {new Date().getFullYear()} {TEAM.name} ({TEAM.short}). All rights reserved. Symbiosis Institute of Technology.
          </div>
          <button className="footer-back-to-top" onClick={scrollToTop}>
            BACK TO TOP ▲
          </button>
        </div>
      </div>
    </footer>
  )
}
