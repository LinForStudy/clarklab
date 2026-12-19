import type { Beacon } from './quest'
import { nearest, regions } from './quest'

export type Point = { x: number; z: number }
export type Route = { target: string; flag?: Point }
export type Destination = Point & { name: string; region?: string; y?: number }
export const origin = { x: 0, z: 0 }
export const freshRoute = (): Route => ({ target: 'auto' })

// Persist only the ID of a landmark: terrain, not an imported save, owns its coordinates.
export function readRoute(raw: unknown): Route {
  if (raw === undefined) return freshRoute()
  if (!raw || typeof raw !== 'object') throw Error('地图标记损坏')
  const { target, flag } = raw as Route
  if (!['auto', 'spawn', 'flag', ...regions].includes(target)) throw Error('地图目标损坏')
  if (flag === undefined && target !== 'flag') return { target }
  if (!flag || ![flag.x, flag.z].every((n) => Number.isInteger(n) && Math.abs(n) <= 1e8))
    throw Error('地图标记坐标损坏')
  return { target, flag: { x: flag.x, z: flag.z } }
}

export function destination(
  route: Route,
  sites: Beacon[],
  lit: string[],
  p: Point,
): Destination | undefined {
  if (route.target === 'spawn') return { ...origin, name: '出生点' }
  if (route.target === 'flag' && route.flag) return { ...route.flag, name: '我的旗帜' }
  const site = sites.find((s) => s.region === route.target) ?? nearest(sites, lit, p.x, p.z)
  return site && { ...site, name: site.region + '信标' }
}

export function distance(p: Point, target: Point) {
  return Math.hypot(target.x + 0.5 - p.x, target.z + 0.5 - p.z)
}

export function guidance(
  p: Point & { y: number },
  yaw: number,
  site: Destination,
  lit: string[],
  canLight: boolean,
) {
  const range = distance(p, site)
  const dy = site.y === undefined ? 0 : site.y - p.y
  const active = site.region && !lit.includes(site.region)
  const close = active ? Math.hypot(range, dy) <= 4 : range <= 2
  const theta = Math.atan2(site.x + 0.5 - p.x, p.z - site.z - 0.5) + yaw
  // Camera forward at yaw 0 is -Z. Positive yaw turns the player toward -X.
  const angle = Math.atan2(Math.sin(theta), Math.cos(theta))
  const turn =
    Math.abs(angle) < 0.16
      ? '正前方'
      : Math.abs(angle) > 2.75
        ? '身后'
        : angle < 0
          ? '向左'
          : '向右'
  const vertical =
    Math.abs(dy) >= 2 ? (dy > 0 ? '上方 ' : '下方 ') + Math.round(Math.abs(dy)) + ' 格' : ''
  const hint = close
    ? active
      ? canLight
        ? '按 R 点亮'
        : '还缺 1 枚星晶'
      : '已抵达'
    : [range < 1 ? '' : turn, vertical].filter(Boolean).join(' · ')
  return { name: site.name, angle, range: Math.round(range), close, hint }
}

export type View = { x: number; z: number; width: number }
// View coordinates denote the north-west corner. X east, Z south, all bounds in blocks.
export function extent(p: Point, overview: boolean, sites: Point[], flag?: Point): View {
  if (!overview) return { x: p.x - 128, z: p.z - 128, width: 256 }
  const points = [origin, ...sites, ...(flag ? [flag] : [])]
  const xs = [p.x, ...points.map((q) => q.x + 0.5)],
    zs = [p.z, ...points.map((q) => q.z + 0.5)]
  const minX = Math.min(...xs),
    maxX = Math.max(...xs),
    minZ = Math.min(...zs),
    maxZ = Math.max(...zs)
  const width = Math.max(96, Math.ceil(Math.max(maxX - minX, maxZ - minZ) * 1.23))
  return { x: (minX + maxX - width) / 2, z: (minZ + maxZ - width) / 2, width }
}

export function project(view: View, point: Point) {
  return { x: (point.x - view.x) / view.width, z: (point.z - view.z) / view.width }
}
export function unproject(view: View, nx: number, nz: number): Point {
  const cell = (n: number) => Math.min(1e8, Math.max(-1e8, Math.floor(n)))
  return { x: cell(view.x + nx * view.width), z: cell(view.z + nz * view.width) }
}
