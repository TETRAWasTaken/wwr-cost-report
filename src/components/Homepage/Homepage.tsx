import HomeNav from './HomeNav'
import HeroSection from './HeroSection'
import InteractiveCarShowcase from './InteractiveCarShowcase'
import SpecsSection from './SpecsSection'
import TeamSection from './TeamSection'
import SponsorsSection from './SponsorsSection'
import CostReportCTA from './CostReportCTA'
import FeedbackSection from './FeedbackSection'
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
        {/* Temporarily disabled — re-enable to restore About WWR & Sponsors sections
        <TeamSection />
        <SponsorsSection />
        */}
        <CostReportCTA onNavigateToCostReport={() => onNavigateToCostReport()} />
        <FeedbackSection />
      </main>

      <HomeFooter onNavigateToCostReport={() => onNavigateToCostReport()} />
    </div>
  )
}
