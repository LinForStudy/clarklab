import { test, expect } from 'vitest'
import { beacons, nearest } from '../src/quest'
import { terrain } from '../src/terrain'
import { generate } from '../src/build'
test('five dry biome beacons can be revisited', () => {
  for(const kind of ['大陆','高原','群岛'] as const)for (const seed of ['晨风', 'A', 'B', '雪山', '89']) {
    const t = terrain(seed,kind),
      sites = beacons(t)
    expect(sites.length).toBe(5)
    for(const s of sites){
    expect(generate(t, Math.floor(s.x / 16), Math.floor(s.z / 16)).read(s.x, s.y, s.z)).toBe(38)
    expect(nearest(sites, [s.region], 0, 0)?.region).not.toBe(s.region)
    }
  }
})
