import HomeNav from './HomeNav'
import HeroSection from './HeroSection'
import InteractiveCarShowcase from './InteractiveCarShowcase'
import SpecsSection from './SpecsSection'
import TeamSection from './TeamSection'
import SponsorsSection from './SponsorsSection'
import CostReportCTA from './CostReportCTA'
import HomeFooter from './HomeFooter'

interface Props {
  onNavigateToCostReport: (categoryFilter?: string) => void
  onTriggerReboot: () => void
}

export default function Homepage({ onNavigateToCostReport, onTriggerReboot }: Props) {
  return (
    <div className="homepage-wrapper">
      <HomeNav
        onNavigateToCostReport={() => onNavigateToCostReport()}
        onTriggerReboot={onTriggerReboot}
      />

      <main className="homepage-main">
        <HeroSection onNavigateToCostReport={() => onNavigateToCostReport()} />
        <InteractiveCarShowcase onNavigateToCostReport={onNavigateToCostReport} />
        <SpecsSection />
        <TeamSection />
        <SponsorsSection />
        <CostReportCTA onNavigateToCostReport={() => onNavigateToCostReport()} />
      </main>

      <HomeFooter onNavigateToCostReport={() => onNavigateToCostReport()} />
    </div>
  )
}
