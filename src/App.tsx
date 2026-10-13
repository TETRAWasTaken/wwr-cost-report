import { useState, useEffect } from 'react'
import Homepage from './components/Homepage/Homepage'
import CostReportView from './components/CostReportView'
import GlitchLoader from './components/GlitchLoader/GlitchLoader'

export default function App() {
  const [showGlitch, setShowGlitch] = useState(() => {
    // Check if user has already seen the boot sequence this session
    const seen = sessionStorage.getItem('wwr_boot_seen')
    return !seen
  })

  const [currentView, setCurrentView] = useState<'home' | 'cost-report'>(() => {
    return window.location.hash.startsWith('#cost-report') ? 'cost-report' : 'home'
  })

  const [targetCategory, setTargetCategory] = useState<string | null>(null)

  // Listen to hash changes for browser forward/back buttons
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#cost-report')) {
        setCurrentView('cost-report')
      } else {
        setCurrentView('home')
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleGlitchComplete = () => {
    sessionStorage.setItem('wwr_boot_seen', 'true')
    setShowGlitch(false)
  }

  const handleTriggerReboot = () => {
    setShowGlitch(true)
  }

  const handleNavigateToCostReport = (categoryFilter?: string) => {
    if (categoryFilter) {
      setTargetCategory(categoryFilter)
    } else {
      setTargetCategory(null)
    }
    window.location.hash = '#cost-report'
    setCurrentView('cost-report')
  }

  const handleBackToHome = () => {
    window.location.hash = '#overview'
    setCurrentView('home')
  }

  return (
    <div className="app-root">
      {/* Glitch Load-up Sequence */}
      {showGlitch && <GlitchLoader onComplete={handleGlitchComplete} />}

      {/* Main Views */}
      {currentView === 'home' ? (
        <Homepage
          onNavigateToCostReport={handleNavigateToCostReport}
          onTriggerReboot={handleTriggerReboot}
        />
      ) : (
        <CostReportView
          onBackToHome={handleBackToHome}
          initialCategory={targetCategory}
        />
      )}
    </div>
  )
}
