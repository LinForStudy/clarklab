import { beacons } from './quest'
import { volume } from './chunk'
import { mesh } from './mesh'
import { type Terrain, config } from './terrain'
// One horizontal halo for AO and neighbor faces. Replay trees and buildings
// from a wider area so a column never depends on a neighbor's load order.
export function generate(t: Terrain, cx: number, cz: number) {
  const X = cx * 16,
    Z = cz * 16,
    buf = new Uint16Array(18 * 18 * 128)
  const at = (x: number, y: number, z: number) => x - X + 1 + 18 * (z - Z + 1) + 324 * y
  const put = (x: number, y: number, z: number, id: number) => {
    if (x >= X - 1 && x < X + 17 && z >= Z - 1 && z < Z + 17 && y >= 0 && y < 128)
      buf[at(x, y, z)] = id
  }
  let high = 0,
    low = 128
  for (let x = X - 1; x < X + 17; x++)
    for (let z = Z - 1; z < Z + 17; z++) {
      const { h, top, biome } = t.sample(x, z)
      high = Math.max(high, h, config.sea)
      low = Math.min(low, h)
      for (let y = 0; y <= Math.max(config.sea, h); y++)
        put(
          x,
          y,
          z,
          y > h
            ? biome === '雪山' && y === config.sea
              ? 23
              : 4
            : y === h
              ? top
              : y > h - 4
                ? top === 7
                  ? 7
                  : 2
                : t.underground(x, y, z, h),
        )
    }
  for (let x = X - 3; x < X + 19; x++)
    for (let z = Z - 3; z < Z + 19; z++) {
      const r = t.hash(x, z),
        { h, biome } = t.sample(x, z)
      if (
        h < 41 ||
        Math.hypot(x, z) < 8 ||
        r % 1000 >= (biome === '森林' ? 52 : biome === '沼泽' ? 29 : biome === '雪山' ? 20 : 10)
      )
        continue
      if (biome === '沙漠') {
        for (let i = 1; i <= 3; i++) put(x, h + i, z, 21)
        continue
      }
      const trunk = biome === '雪山' ? 9 : biome === '沼泽' ? 29 : r % 3 ? 5 : 10
      const height = 4 + ((r >>> 10) % 3) + (trunk === 9 ? 2 : 0)
      for (let j = height - 2; j <= height + 1; j++) {
        const radius = j === height + 1 ? 1 : trunk === 9 && j === height ? 1 : 2
        for (let u = -radius; u <= radius; u++)
          for (let v = -radius; v <= radius; v++) {
            if (Math.abs(u) + Math.abs(v) > radius + 1) continue
            put(x + u, h + j, z + v, trunk === 9 ? 17 : 6)
          }
      }
      for (let i = 1; i <= height; i++) put(x, h + i, z, trunk)
    }
  // One candidate per 48-cell region. Only build on dry, nearly flat land.
  for (let a = Math.floor((X - 12) / 48); a <= Math.floor((X + 28) / 48); a++)
    for (let b = Math.floor((Z - 12) / 48); b <= Math.floor((Z + 28) / 48); b++) {
      const r = t.hash(a + 321, b - 123),
        x = a * 48 + 12 + (r % 24),
        z = b * 48 + 12 + ((r >>> 8) % 24)
      const kind = (r >>> 16) % 5
      const pads = kind === 4 ? [-6, 0, 6] : [0]
      const h = t.sample(x, z).h
      let ok = true
      for (const dx of pads)
        for (let i = -2; i <= 2; i++)
          for (let j = -2; j <= 2; j++) {
            const g = t.sample(x + dx + i, z + j).h
            if (g <= config.sea || Math.abs(g - h) > 1) ok = false
          }
      if (!ok) continue
      for (const dx of pads)
        for (let i = -2; i <= 2; i++)
          for (let j = -2; j <= 2; j++) {
            const u = x + dx + i,
              v = z + j,
              edge = Math.abs(i) === 2 || Math.abs(j) === 2
            for (let y = h - 1; y <= h + 9; y++) {
              let id = y <= h ? 19 : 0
              if (y > h && y <= h + 4) {
                if (kind === 0 || kind === 4)
                  id =
                    y === h + 4
                      ? 25
                      : edge && !(i === 0 && j === 2)
                        ? y === h + 2 && j === 0
                          ? 11
                          : 18
                        : 0
                if (kind === 1 && Math.abs(i * j) === 4 && y - h <= 1 + (t.hash(u, v) % 4)) id = 20
                if (kind === 2 && y === h + 1) id = !i && !j ? 28 : Math.abs(i) === 2 ? 5 : 0
                if (kind === 3 && y === h + 1 && !i && !j) id = 26
              }
              put(u, y, v, id)
            }
          }
    }
  for (const site of beacons(t)) {
    const { x, y, z } = site
    if (x < X - 2 || x > X + 17 || z < Z - 2 || z > Z + 17) continue
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++)
        for (let k = -3; k <= 8; k++)
          put(x + i, y + k, z + j, k <= -2 ? 19 : !i && !j ? (k === -1 ? 20 : k === 0 ? 38 : 0) : 0)
  }
  return {
    high,
    low,
    read: (x: number, y: number, z: number) => (y < 0 ? 3 : y >= 128 ? 0 : buf[at(x, y, z)]),
  }
}
export type Edit = [number, number, number, number]
export function build(t: Terrain, cx: number, cz: number, edits: Edit[] = [], mask = 255) {
  const { high, low, read } = generate(t, cx, cz),
    layers = []
  const overrides = new Map<number, number>()
  const addr = (x: number, y: number, z: number) =>
    x - cx * 16 + 1 + (z - cz * 16 + 1) * 18 + y * 324
  for (const [x, y, z, id] of edits) overrides.set(addr(x, y, z), id)
  for (let cy = 0; cy < 8; cy++) {
    if(!(mask & (1<<cy)))continue
    if (!edits.length && cy * 16 > high + 10) {
      layers[cy]={ data: new Uint16Array(4096), batches: [], buried: false }
      continue
    }
    const { data, padded } = volume(
      (x, y, z) =>
        overrides.get(x + 1 + (z + 1) * 18 + (y + cy * 16) * 324) ??
        read(x + cx * 16, y + cy * 16, z + cz * 16),
    )
    layers[cy]={ data, batches: mesh(padded), buried: cy * 16 + 16 < low - 3 }
  }
  return layers
}
export type Layers = ReturnType<typeof build>
