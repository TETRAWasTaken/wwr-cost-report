import { TEAM, formatINR, grandTotal } from '../../data/costData'
import { useCountUp } from '../../hooks/useCountUp'
import logoImg from '../../assets/Text_RB_Logo.png'

interface Props {
  onBackToHome?: () => void
}

export default function TopBar({ onBackToHome }: Props) {
  const { ref, value } = useCountUp(grandTotal(), 1800)

  return (
    <header className="topbar">
      <div className="topbar__brand-group">
        {onBackToHome && (
          <button
            className="topbar__back-btn"
            onClick={onBackToHome}
            title="Return to WWR Motorsport Homepage"
          >
            <span className="back-arrow">←</span>
            <span className="back-text">HOMEPAGE</span>
          </button>
        )}

        <div className="topbar__brand" onClick={onBackToHome} style={{ cursor: onBackToHome ? 'pointer' : 'default' }}>
          <img src={logoImg} alt={TEAM.name} className="topbar__logo-img" />
          <div className="topbar__text">
            <span className="topbar__team">{TEAM.short} STUDENT CHAPTER</span>
            <span className="topbar__car">
              {TEAM.university} &middot; {TEAM.car} &middot; {TEAM.engine}
            </span>
          </div>
        </div>
      </div>

      <div className="topbar__total" ref={ref}>
        <span className="topbar__total-label">Total Vehicle Cost</span>
        <span className="topbar__total-value">{formatINR(value)}</span>
      </div>
    </header>
  )
}
