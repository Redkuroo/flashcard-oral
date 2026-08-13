let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  if (!audioContext) {
    audioContext = new AudioContext()
  }

  if (audioContext.state === 'suspended') {
    void audioContext.resume()
  }

  return audioContext
}

export function playTapSound() {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.setValueAtTime(620, now)
  oscillator.frequency.exponentialRampToValueAtTime(320, now + 0.06)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1)

  oscillator.connect(gain)
  gain.connect(ctx.destination)

  oscillator.start(now)
  oscillator.stop(now + 0.1)
}

export function playBonusTapSound() {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  ;[880, 1175].forEach((frequency, index) => {
    const oscillator = ctx.createOscillator()
    const gain = ctx.createGain()
    const start = now + index * 0.05

    oscillator.type = 'triangle'
    oscillator.frequency.setValueAtTime(frequency, start)

    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.08, start + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12)

    oscillator.connect(gain)
    gain.connect(ctx.destination)

    oscillator.start(start)
    oscillator.stop(start + 0.12)
  })
}
