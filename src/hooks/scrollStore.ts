// Minimal external store tracking which "scene" (Hero / category / Summary)
// the viewport centre is currently over, plus the fractional progress toward
// the next scene. The 3D camera rig reads this every animation frame without
// subscribing to React re-renders; HUD elements that need to re-render (like
// the active sector dot) use the React hook below.

import { useSyncExternalStore } from 'react'

type Listener = () => void

export interface TimelineState {
  index: number // active scene index (integer, clamped)
  frac: number // 0..1 progress toward index + 1
}

class ScrollStore {
  private offsets: number[] = []
  private state: TimelineState = { index: 0, frac: 0 }
  private listeners = new Set<Listener>()

  registerOffsets(offsets: number[]) {
    this.offsets = offsets
  }

  subscribe = (listener: Listener) => {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  getState = () => this.state

  private notify() {
    this.listeners.forEach((l) => l())
  }

  recompute() {
    if (this.offsets.length < 2) return
    const referenceY = window.scrollY + window.innerHeight * 0.5
    const maxIdx = this.offsets.length - 1
    let idx = 0
    for (let i = 0; i < this.offsets.length; i++) {
      if (referenceY >= this.offsets[i]) idx = i
    }
    const clampedSpanIdx = Math.min(idx, maxIdx - 1)
    const span = this.offsets[clampedSpanIdx + 1] - this.offsets[clampedSpanIdx]
    const raw = span > 0 ? (referenceY - this.offsets[clampedSpanIdx]) / span : 0
    const frac = idx >= maxIdx ? 1 : Math.min(1, Math.max(0, raw))

    const prev = this.state
    if (prev.index !== idx || Math.abs(prev.frac - frac) > 0.0008) {
      this.state = { index: idx, frac }
      this.notify()
    }
  }
}

export const scrollStore = new ScrollStore()

export function initScrollTracking(getOffsets: () => number[]) {
  const update = () => {
    scrollStore.registerOffsets(getOffsets())
    scrollStore.recompute()
  }
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  return () => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
  }
}

/** Hook returning real-time scroll timeline state { index, frac } for smooth transitions */
export function useScrollTimeline(): TimelineState {
  return useSyncExternalStore(
    scrollStore.subscribe,
    scrollStore.getState,
    () => ({ index: 0, frac: 0 })
  )
}
