// Measure actual frame intervals, independent of the fixed-step physics clock.
export class Resolution {
  private elapsed = 0
  private frames = 0
  private slow = 0
  private fast = 0
  private recovery = 5
  private lastRaise = -Infinity
  private time = 0
  scale = 1

  resetWindow() {
    this.elapsed = this.frames = this.slow = this.fast = 0
  }

  sample(ms: number) {
    if (ms <= 0 || ms > 500) {
      this.resetWindow()
      return
    }
    this.elapsed += ms
    this.time += ms
    this.frames++
    if (this.elapsed < 1000) return
    const fps = this.frames * 1000 / this.elapsed
    this.frames = this.elapsed = 0
    this.slow = fps < 48 ? this.slow + 1 : 0
    this.fast = fps >= 58 ? this.fast + 1 : 0
    if (this.slow >= 2 && this.scale > 0.5) {
      // Back off if the previous increase immediately overloaded the GPU.
      if (this.time - this.lastRaise < 5000) this.recovery = Math.min(60, this.recovery * 2)
      this.scale -= 0.25
    } else if (this.fast >= this.recovery && this.scale < 1) {
      this.lastRaise = this.time
      this.scale += 0.25
    } else return
    this.resetWindow()
    return this.scale
  }
}