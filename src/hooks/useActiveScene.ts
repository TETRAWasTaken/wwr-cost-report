import { useSyncExternalStore } from 'react'
import { scrollStore } from './scrollStore'

/** Returns the active scene index (0 = Hero, last = Summary), re-rendering only on change. */
export function useActiveSceneIndex(): number {
  return useSyncExternalStore(
    scrollStore.subscribe,
    () => scrollStore.getState().index,
    () => 0
  )
}
