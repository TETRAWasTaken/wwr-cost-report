import { useState, useEffect, useRef } from 'react'
import logoImg from '../../assets/Text_RB_Logo.png'

interface Props {
  onComplete: () => void
}

const BOOT_LOGS = [
  'SYS_BOOT: SIT RACING TELEMETRY KERNEL v2.6',
  'CALIBRATING CAN-BUS ECU SENSORS & INJECTORS...',
  'RESOLVING 4130 CHROMOLY SPACEFRAME GEOMETRY...',
  'MOUNTING ULTRA-LIGHTWEIGHT COMPOSITE BODYWORK...',
  'CONFIGURING KTM RC 390 POWERTRAIN & CUSTOM BACKPLATE...',
  'SYNCHRONIZING ELEANOR 3.0 REALTIME 3D TELEMETRY...',
  'STATUS: ONLINE // ALL SYSTEMS GREEN // RACE MODE ENGAGED',
]

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%#@*&!/<>[]_'

export default function GlitchLoader({ onComplete }: Props) {
  const [progress, setProgress] = useState(0)
  const [logIndex, setLogIndex] = useState(0)
  const [scrambleTitle, setScrambleTitle] = useState('WRENCH WIELDERS RACING')
  const [isFinishing, setIsFinishing] = useState(false)
  const hasCompletedRef = useRef(false)

  // Scramble effect
  useEffect(() => {
    const target = 'WRENCH WIELDERS RACING'
    let iteration = 0
    const interval = setInterval(() => {
      setScrambleTitle(
        target
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < iteration) return target[index]
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
          })
          .join('')
      )
      if (iteration >= target.length) {
        clearInterval(interval)
      }
      iteration += 1 / 2
    }, 35)

    return () => clearInterval(interval)
  }, [])

  // Steady, clean progress progression
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          return 100
        }
        const delta = Math.floor(Math.random() * 4) + 4
        return Math.min(100, prev + delta)
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  // Update log index based on progress
  useEffect(() => {
    const index = Math.min(
      BOOT_LOGS.length - 1,
      Math.floor((progress / 100) * BOOT_LOGS.length)
    )
    if (index !== logIndex) {
      setLogIndex(index)
    }
  }, [progress, logIndex])

  // Clean finish sequence
  const handleFinish = () => {
    if (hasCompletedRef.current) return
    hasCompletedRef.current = true
    setIsFinishing(true)
    setTimeout(() => {
      onComplete()
    }, 450)
  }

  useEffect(() => {
    if (progress >= 100 && !isFinishing) {
      const timeout = setTimeout(() => {
        handleFinish()
      }, 300)
      return () => clearTimeout(timeout)
    }
  }, [progress, isFinishing])

  // ESC key to skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        handleFinish()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div
      className={`glitch-overlay ${isFinishing ? 'is-exiting' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="System Boot Sequence"
    >
      {/* CRT Scanline & noise layers */}
      <div className="glitch-crt-lines" />
      <div className="glitch-vignette" />
      <div className="glitch-noise-grid" />

      <div className="glitch-container">
        {/* Top telemetry bar */}
        <div className="glitch-hud-header">
          <div className="glitch-badge">
            <span className="glitch-pulse" />
            <span className="glitch-hud-code">SYS_INIT // WWR_OS_2026</span>
          </div>
          <div className="glitch-hud-right">
            <button
              className="glitch-skip-btn"
              onClick={handleFinish}
              title="Skip boot sequence (Esc)"
            >
              SKIP [ESC] ➔
            </button>
          </div>
        </div>

        {/* Center brand glitch */}
        <div className="glitch-hero">
          <div className="glitch-emblem-wrap">
            <img src={logoImg} alt="WWR - Wrench Wielders Racing" className="glitch-logo-img" />
            <div className="glitch-emblem-ring" />
          </div>

          <div className="glitch-title-wrap">
            <div className="glitch-title" data-text={scrambleTitle}>
              {scrambleTitle}
            </div>
            <div className="glitch-sub">
              FORMULA STUDENT RACING TEAM &middot; SYMBIOSIS INSTITUTE OF TECHNOLOGY, PUNE
            </div>
          </div>

          <div className="glitch-car-tag">
            <span className="car-tag-chip">CAR // ELEANOR 3.0</span>
            <span className="car-tag-divider">/</span>
            <span className="car-tag-chip">ENGINE // KTM RC 390</span>
            <span className="car-tag-divider">/</span>
            <span className="car-tag-chip">CHAPTER // WWR STUDENT CHAPTER</span>
          </div>
        </div>

        {/* Telemetry boot logger */}
        <div className="glitch-console">
          <div className="glitch-console-header">
            <span className="console-prompt">&gt; TELEMETRY BOOT STREAM:</span>
            <span className="console-percent">{String(progress).padStart(3, '0')}%</span>
          </div>

          <div className="glitch-log-display">
            <div className="glitch-log-current">
              <span className="log-arrow">&gt;&gt;</span> {BOOT_LOGS[logIndex]}
            </div>
            <div className="glitch-log-prev">
              {logIndex > 0 ? BOOT_LOGS[logIndex - 1] : 'ESTABLISHING HIGH-SPEED TELEMETRY LINK...'}
            </div>
          </div>

          <div className="glitch-progress-wrap">
            <div className="glitch-progress-bar" style={{ width: `${progress}%` }}>
              <div className="glitch-progress-light" />
            </div>
          </div>

          <div className="glitch-footer-telemetry">
            <span>MEM: 64MB OK</span>
            <span>SHADERS: COMPILED</span>
            <span>DRACO: MOUNTED</span>
            <span>WEBGL2: ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  )
}
