import { TEAM, formatINR, grandTotal } from '../../data/costData'
import { useCountUp } from '../../hooks/useCountUp'

export default function TopBar() {
  const { ref, value } = useCountUp(grandTotal(), 1800)

  return (
    <header className="topbar">
      <div className="topbar__brand">
        <svg className="topbar__mark" viewBox="0 0 40 40" aria-hidden="true">
          <path d="M8 30 L20 8 L32 30 Z" fill="none" stroke="var(--red)" strokeWidth="3" />
          <path d="M13.5 30 L20 17 L26.5 30" fill="none" stroke="var(--blue)" strokeWidth="3" />
        </svg>
        <div className="topbar__text">
          <span className="topbar__team">{TEAM.university}</span>
          <span className="topbar__car">{TEAM.name} &middot; CAR #{TEAM.car} &middot; {TEAM.competition} {TEAM.year}</span>
        </div>
      </div>
      <div className="topbar__total" ref={ref}>
        <span className="topbar__total-label">Total Vehicle Cost</span>
        <span className="topbar__total-value">{formatINR(value)}</span>
      </div>
    </header>
  )
}
