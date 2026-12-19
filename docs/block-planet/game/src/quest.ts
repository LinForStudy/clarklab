import type { Terrain } from './terrain'
export const regions = ['草原', '森林', '沙漠', '雪山', '沼泽']
export type Beacon = { x: number; y: number; z: number; region: string }
const cache = new WeakMap<Terrain, Beacon[]>()
export function beacons(gen: Terrain) {
  const existing = cache.get(gen)
  if (existing) return existing
  const sites: Beacon[] = []
  for (let r = 1; r <= 110 && sites.length < 5; r++)
    for (let a = -r; a <= r; a++)
      for (const b of [-r, r]) {
        const x = a * 15 + 6,
          z = b * 15 + 4,
          { h, biome } = gen.sample(x, z)
        if (h <= 40 || !regions.includes(biome) || sites.some((s) => s.region === biome)) continue
        if ([-1, 1].some((i) => [-1, 1].some((j) => Math.abs(gen.sample(x + i, z + j).h - h) > 1)))
          continue
        sites.push({ x, y: h + 2, z, region: biome })
      }
  cache.set(gen, sites)
  return sites
}
export function nearest(sites: Beacon[], found: string[], x: number, z: number) {
  const distance = (s: Beacon) => Math.hypot(x - s.x, z - s.z)
  return sites.filter((s) => !found.includes(s.region)).sort((a, b) => distance(a) - distance(b))[0]
}
