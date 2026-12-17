import { useState } from 'react'
import logoImg from '../../assets/Text_RB_Logo.png'

interface Props {
  onNavigateToCostReport: () => void
  onTriggerReboot: () => void
}

export default function HomeNav({ onNavigateToCostReport, onTriggerReboot }: Props) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="homenav glass">
      <div className="homenav-inner">
        {/* Official Team Logo & Brand */}
        <div className="homenav-brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={logoImg} alt="WWR - Wrench Wielders Racing" className="homenav-logo-img" />
          <div className="homenav-title-group">
            <span className="homenav-team-sub">SIT PUNE &middot; WWR STUDENT CHAPTER</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="homenav-links" aria-label="Main Navigation">
          <button className="homenav-link" onClick={() => handleNavClick('overview')}>
            OVERVIEW
          </button>
          <button className="homenav-link" onClick={() => handleNavClick('car-showcase')}>
            3D MODEL
          </button>
          <button className="homenav-link" onClick={() => handleNavClick('specs')}>
            SPECS & TELEMETRY
          </button>
          {/* Temporarily disabled with About WWR & Sponsors sections
          <button className="homenav-link" onClick={() => handleNavClick('team')}>
            THE TEAM
          </button>
          <button className="homenav-link" onClick={() => handleNavClick('sponsors')}>
            PARTNERS
          </button>
          */}
          <button className="homenav-link" onClick={() => handleNavClick('feedback')}>
            FEEDBACK
          </button>
        </nav>

        {/* Action Controls */}
        <div className="homenav-actions">
          {/* Reboot Sequence Button */}
          <button
            className="homenav-reboot-btn"
            onClick={onTriggerReboot}
            title="Replay boot sequence"
          >
            ⚡ REBOOT SEQUENCE
          </button>

          {/* Prominent COST REPORT Button */}
          <button
            className="homenav-cost-btn"
            onClick={onNavigateToCostReport}
            title="Open the SUPRA 2026 Cost & Manufacturing Report"
          >
            <span className="cost-btn-pulse" />
            <span className="cost-btn-text">COST REPORT</span>
            <span className="cost-btn-arrow">➔</span>
          </button>

          {/* Mobile hamburger toggle */}
          <button
            className="homenav-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="homenav-mobile-menu glass animate-fade-in">
          <button className="mobile-menu-link" onClick={() => handleNavClick('overview')}>
            OVERVIEW
          </button>
          <button className="mobile-menu-link" onClick={() => handleNavClick('car-showcase')}>
            3D MODEL SHOWCASE
          </button>
          <button className="mobile-menu-link" onClick={() => handleNavClick('specs')}>
            SPECIFICATIONS & TELEMETRY
          </button>
          {/* Temporarily disabled with About WWR & Sponsors sections
          <button className="mobile-menu-link" onClick={() => handleNavClick('team')}>
            THE TEAM
          </button>
          <button className="mobile-menu-link" onClick={() => handleNavClick('sponsors')}>
            SPONSORS & PARTNERS
          </button>
          */}
          <button className="mobile-menu-link" onClick={() => handleNavClick('feedback')}>
            FEEDBACK & SUGGESTIONS
          </button>
          <button
            className="mobile-menu-cost-btn"
            onClick={() => {
              setMobileMenuOpen(false)
              onNavigateToCostReport()
            }}
          >
            LAUNCH COST REPORT ➔
          </button>
        </div>
      )}
    </header>
  )
}
