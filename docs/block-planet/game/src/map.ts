import { config, type Terrain } from './terrain'
import type { View } from './navigation'

export const colors: Record<string, string> = {
  草原: '#a7cc70',
  森林: '#468d5d',
  沼泽: '#709d88',
  沙漠: '#edc980',
  雪山: '#e6f4fd',
  海洋: '#439dc4',
}

// Only rasterise again on zoom; markers and the bearing line are independent HTML/SVG layers.
export function drawMap(c: HTMLCanvasElement, t: Terrain, view: View) {
  const g = c.getContext('2d')!
  const grid = 224,
    size = c.width / grid,
    interval = view.width / grid
  const north = new Float32Array(grid)
  for (let j = 0; j < grid; j++) {
    let west = 0
    for (let i = 0; i < grid; i++) {
      const s = t.sample(
        Math.floor(view.x + (i + 0.5) * interval),
        Math.floor(view.z + (j + 0.5) * interval),
      )
      const wet = s.h < config.sea
      const shade = wet
        ? (config.sea - s.h) * -0.025
        : (((i ? s.h - west : 0) + (j ? s.h - north[i] : 0)) * 0.07) / Math.max(1, interval)
      const x = i * size,
        y = j * size
      g.fillStyle = wet ? colors.海洋 : colors[s.biome]
      g.fillRect(x, y, size, size)
      if (shade) {
        g.globalAlpha = Math.min(0.27, Math.abs(shade))
        g.fillStyle = shade > 0 ? '#ffffde' : '#102b45'
        g.fillRect(x, y, size, size)
        g.globalAlpha = 1
      }
      west = north[i] = s.h
    }
  }
  g.fillStyle = '#152e4125'
  for (let i = 1; i < 8; i++) {
    g.fillRect((i * c.width) / 8, 0, 1, c.height)
    g.fillRect(0, (i * c.height) / 8, c.width, 1)
  }
}
