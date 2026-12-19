import { test, expect } from 'vitest'
import { guidance, readRoute, destination, project, unproject, extent } from '../src/navigation'
import { terrain } from '../src/terrain'
import { beacons } from '../src/quest'

const p = { x: 0.5, y: 46, z: 0.5 }
const sites = beacons(terrain('晨风'))
test('the arrow rotates with the camera and wraps at full turns', () => {
  const site = { x: 12, z: 0, name: 'east' }
  const look = (yaw: number) => guidance(p, yaw, site, [], true)
  expect(look(0).hint).toBe('向右')
  expect(look(-Math.PI / 2).angle).toBeCloseTo(0)
  expect(look(Math.PI / 2).hint).toBe('身后')
  expect(look(Math.PI * 5).hint).toBe('向左')
})
test('vertical distance matters; arrival alone never consumes a crystal', () => {
  const target = { x: 0, y: 46, z: 0, name: '雪山信标', region: '雪山' }
  const look = (dy: number, has: boolean) => guidance({ ...p, y: 46 + dy }, 0, target, [], has)
  expect(look(5, true).hint).toContain('下方 5 格')
  expect(look(-7, true).hint).toContain('上方 7 格')
  expect(look(4, false).hint).toContain('还缺')
  expect(look(4, true).hint).toContain('按 R')
  expect(guidance(p, 0, target, ['雪山'], false).hint).toBe('已抵达')
})
test('manual targets win even when a closer beacon is available; automatic skips lit sites', () => {
  const lit = ['草原']
  expect(destination({ target: '沼泽' }, sites, lit, p)?.region).toBe('沼泽')
  expect(destination({ target: 'auto' }, sites, lit, p)?.region).toBe('森林')
  expect(
    destination(
      { target: 'auto' },
      sites,
      sites.map((s) => s.region),
      p,
    ),
  ).toBeUndefined()
  expect(destination({ target: 'spawn' }, sites, lit, p)).toMatchObject({ x: 0, z: 0 })
  expect(destination({ target: 'flag', flag: { x: -16, z: 0 } }, sites, lit, p)).toMatchObject({
    x: -16,
    z: 0,
  })
})
test('the overview fits remote landmarks; the local map remains 256 blocks wide', () => {
  const flag = { x: -1215, z: 932 }
  const v = extent(p, true, sites, flag)
  for (const q of [flag, ...sites]) {
    const point = project(v, { x: q.x + 0.5, z: q.z + 0.5 })
    expect(Math.max(Math.abs(point.x - 0.5), Math.abs(point.z - 0.5))).toBeLessThan(0.45)
    expect(unproject(v, point.x, point.z)).toEqual({ x: q.x, z: q.z })
  }
  const local = extent(p, false, sites, flag)
  expect(local.width).toBe(256)
  expect(unproject(local, 0.49, 0.5)).toEqual({ x: -3, z: 0 })
})
test('older saves use automatic navigation; importing rejects forged and unbounded markers', () => {
  expect(readRoute(undefined)).toEqual({ target: 'auto' })
  for (const value of [
    null,
    { target: 'flag' },
    { target: 'invalid' },
    { target: 'auto', flag: { x: 1e9, z: 0 } },
    { target: 'auto', flag: { x: 1.2, z: 0 } },
  ]) {
    expect(() => readRoute(value)).toThrow()
  }
  const route = { target: '森林', flag: { x: -1, z: 16 } }
  const copy = readRoute(route)
  expect(copy).toEqual(route)
  expect(copy.flag).not.toBe(route.flag)
})
