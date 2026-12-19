import { createNoise2D, createNoise3D } from 'simplex-noise'
export const config = { base: 45, sea: 39, continent: 17, ridge: 27, detail: 4, min: 8, max: 112 }
function mix(x: number) {
  x = Math.imul(x ^ (x >>> 16), 0x7feb352d)
  x = Math.imul(x ^ (x >>> 15), 0x846ca68b)
  return (x ^ (x >>> 16)) >>> 0
}
const smooth = (x: number) => {
  x = Math.max(0, Math.min(1, x))
  return x * x * (3 - 2 * x)
}
export type WorldKind='大陆'|'群岛'|'高原'
export function terrain(seed: string,kind:WorldKind='大陆') {
  let s = 17
  for (const c of seed) s = mix(s ^ c.charCodeAt(0))
  let state = s
  const rand = () => mix(++state) / 4294967296
  const hash = (x: number, z: number) => mix(s ^ Math.imul(x, 73856093) ^ Math.imul(z, 19349663))
  const n = createNoise2D(rand),
    cave = createNoise3D(rand),
    ore = createNoise3D(rand)
  const fbm = (x: number, z: number) =>
    n(x, z) * 0.66 + n(2 * x, 2 * z) * 0.24 + n(4 * x, 4 * z) * 0.1
  const cfg = config
  function sample(x: number, z: number) {
    const u = x + 11 * n(x / 91, z / 91),
      v = z + 13 * n(x / 88 + 7, z / 88)
    const far = smooth((Math.hypot(x, z) - 9) / 54)
    const heat = fbm(u / 133 + 41, v / 133),
      moist = fbm(u / 110, v / 110 + 71)
    const river =
      Math.abs(Math.sin((z + 19 + 9 * n(x / 48, z / 96) + 20 * far * n(x / 104, z / 118)) / 50)) *
      50
    const ridge = Math.max(0, 0.56 - Math.abs(n(u / 83, v / 83))) * 2
    const land =
      cfg.base +
      far *
        ((kind==='群岛'?-8:kind==='高原'?8:0) +
          fbm(u / (kind==='群岛'?85:170), v / (kind==='群岛'?85:170)) * cfg.continent +
          ridge * ridge * cfg.ridge * smooth((0.18 - heat) * 2.6)) +
      cfg.detail * fbm(x / 31, z / 31)
    const bank = smooth((river - 3) / 13)
    const blend = smooth((Math.hypot(x, z) - 5) / 9)
    const h = Math.round(
      Math.max(
        cfg.min,
        Math.min(
          cfg.max,
          45 * (1 - blend) + blend * ((cfg.sea - 3 + river * 0.35) * (1 - bank) + bank * land),
        ),
      ),
    )
    const biome =
      h < cfg.sea && river > 12
        ? '海洋'
        : h > 62 || (heat < -0.44 && far > 0.7)
          ? '雪山'
          : far > 0.6 && heat > 0.24 && moist < 0.1
            ? '沙漠'
            : h < 44 && moist > 0.29
              ? '沼泽'
              : moist > 0.03 && far > 0.12
                ? '森林'
                : '草原'
    const top = biome === '雪山' ? 8 : biome === '沙漠' || h <= 40 ? 7 : biome === '沼泽' ? 20 : 1
    return { h, biome, top }
  }
  function underground(x: number, y: number, z: number, h: number) {
    if (y < 2) return 3
    const q = cave(x * 0.041, y * 0.062, z * 0.041)
    if (q > 0.52 || (Math.abs(q) < 0.065 && cave(x * 0.065 + 30, y * 0.065, z * 0.065) > 0.52))
      return y < 9 ? 4 : 0
    const vein = ore(x * 0.17, y * 0.23, z * 0.17)
    if (q > 0.42 && vein > 0.55) return 16
    if (vein > 0.68) return y < 13 ? 15 : y < 22 ? 14 : y < 36 ? 13 : 12
    if (vein < -0.73 && y < h - 4) return 12
    return 3
  }
  return { sample, hash, underground }
}
export type Terrain = ReturnType<typeof terrain>
