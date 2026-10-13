// Sound effects disabled per user request.
// All methods are silent no-ops to preserve stability and avoid AudioContext overhead.

export const sfx = {
  isMuted: () => true,
  setMuted: () => {},
  toggleMute: () => true,
  playTick: () => {},
  playGlitch: () => {},
  playBeep: () => {},
  playSuccess: () => {},
}
