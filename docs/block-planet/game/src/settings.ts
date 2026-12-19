export const defaults = {
  sensitivity: 2,
  fov: 68,
  cameraDistance: 4.5,
  radius: 5,
  shadows: true,
  quality: 1,
  volume: 0.25,
  third: false,
}
export type Settings = typeof defaults
export function preferences() {
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem('planet.config') || '{}') } as Settings
  } catch {
    return { ...defaults }
  }
}
let audio: AudioContext | undefined
export function chime(volume: number) {
  if (!volume || !window.AudioContext) return
  audio ??= new AudioContext()
  const tone = audio.createOscillator(),
    gain = audio.createGain()
  tone.frequency.value = 590
  gain.gain.value = volume * 0.18
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.16)
  tone.connect(gain).connect(audio.destination)
  tone.start()
  tone.stop(audio.currentTime + 0.17)
}
