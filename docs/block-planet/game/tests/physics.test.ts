import { test, expect } from 'vitest'
import { Player } from '../src/player'
test('climbs one step and stops at a wall', () => {
  const p = new Player()
  p.p.y = 43
  p.keys.add('KeyD')
  p.keys.add('ShiftLeft')
  for (let i = 0; i < 140; i++) p.tick((x, y) => +(y < (x >= 16 ? 48 : x >= 5 ? 44 : 43)))
  expect(p.p.x).toBeGreaterThan(15)
  expect(p.p.x).toBeLessThan(15.71)
  expect(p.p.y).toBeCloseTo(44)
})
test('falls from height and responds to removed floor', () => {
  const p = new Player()
  p.p.y = 120
  for (let i = 0; i < 300; i++) p.tick((x, y) => +(y === 16))
  expect(p.p.y).toBeCloseTo(17)
  for (let i = 0; i < 60; i++) p.tick((x, y) => +(y === 14))
  expect(p.p.y).toBeCloseTo(15)
})
