import { useEffect, useMemo } from 'react'
import { categories, heroKeyframe, summaryKeyframe, interactiveKeyframe, TEAM } from './data/costData'
import { initScrollTracking } from './hooks/scrollStore'
import { useActiveSceneIndex } from './hooks/useActiveScene'
import CanvasStage from './components/Scene/CanvasStage'
import TopBar from './components/HUD/TopBar'
import SectorNav from './components/HUD/SectorNav'
import Reticle from './components/HUD/Reticle'
import Hero from './components/Sections/Hero'
import CategorySection from './components/Sections/CategorySection'
import Summary from './components/Sections/Summary'
import InteractiveShowcase from './components/Sections/InteractiveShowcase'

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

export default function App() {
  useEffect(() => {
    const getOffsets = () =>
      sceneIds.map((id) => {
        const el = document.getElementById(id)
        if (!el) return 0
        return el.getBoundingClientRect().top + window.scrollY
      })
    return initScrollTracking(getOffsets)
  }, [])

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
    <>
      <CanvasStage activeId={activeCategory?.id ?? null} keyframes={keyframes} isInteractive={isAtEnd} />

      <TopBar />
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
    </>
  )
}
