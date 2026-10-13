import { useEffect, useMemo } from 'react'
import { categories, heroKeyframe, summaryKeyframe, interactiveKeyframe, TEAM } from '../data/costData'
import { initScrollTracking } from '../hooks/scrollStore'
import { useActiveSceneIndex } from '../hooks/useActiveScene'
import CanvasStage from './Scene/CanvasStage'
import TopBar from './HUD/TopBar'
import SectorNav from './HUD/SectorNav'
import Reticle from './HUD/Reticle'
import Hero from './Sections/Hero'
import CategorySection from './Sections/CategorySection'
import Summary from './Sections/Summary'
import InteractiveShowcase from './Sections/InteractiveShowcase'

const sceneIds = ['hero', ...categories.map((c) => c.id), 'summary', 'interactive']

const keyframes = [
  heroKeyframe,
  ...categories.map((c) => ({ cameraPos: c.cameraPos, cameraTarget: c.cameraTarget })),
  summaryKeyframe,
  interactiveKeyframe,
]

const navItems = [
  { id: 'hero', label: 'Overview' },
  ...categories.map((c) => ({ id: c.id, label: c.shortName })),
  { id: 'summary', label: 'Summary' },
  { id: 'interactive', label: '3D Model' },
]

interface Props {
  onBackToHome: () => void
  initialCategory?: string | null
}

export default function CostReportView({ onBackToHome, initialCategory }: Props) {
  useEffect(() => {
    // Scroll to top or target category on mount
    if (initialCategory) {
      setTimeout(() => {
        const el = document.getElementById(initialCategory)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    const getOffsets = () =>
      sceneIds.map((id) => {
        const el = document.getElementById(id)
        if (!el) return 0
        return el.getBoundingClientRect().top + window.scrollY
      })
    return initScrollTracking(getOffsets)
  }, [initialCategory])

  const activeIndex = useActiveSceneIndex()
  const isAtEnd = activeIndex >= keyframes.length - 2
  const isInteractiveScene = activeIndex === keyframes.length - 1

  const activeCategory = useMemo(() => {
    if (activeIndex >= 1 && activeIndex <= categories.length) {
      return categories[activeIndex - 1]
    }
    return null
  }, [activeIndex])

  return (
    <div className="cost-report-page">
      <CanvasStage activeId={activeCategory?.id ?? null} keyframes={keyframes} isInteractive={isAtEnd} />

      <TopBar onBackToHome={onBackToHome} />
      <SectorNav items={navItems} />
      <Reticle
        label={
          activeCategory
            ? activeCategory.name
            : activeIndex === 0
            ? TEAM.car
            : isInteractiveScene
            ? `${TEAM.car} 3D MODEL`
            : 'FULL BUILD'
        }
        sublabel={
          activeCategory
            ? activeCategory.sector
            : activeIndex === 0
            ? 'SYSTEM OVERVIEW'
            : isInteractiveScene
            ? 'INTERACTIVE INSPECTION'
            : 'COST SUMMARY'
        }
        accent={activeCategory ? activeCategory.accent : isInteractiveScene ? 'blue' : 'neutral'}
      />

      <main className="scroll-track">
        <Hero />
        {categories.map((c, i) => (
          <CategorySection key={c.id} category={c} index={i} />
        ))}
        <Summary />
        <InteractiveShowcase />
      </main>
    </div>
  )
}
