import { test, expect } from 'vitest'
import { Player } from '../src/player'
import { PerspectiveCamera } from 'three'
test('walk, jump and land across negative boundary', () => {
  const p = new Player(),
    floor = (x: number, y: number) => +(y < 43)
  p.p.y = 43
  p.keys.add('KeyW')
  for (let i = 0; i < 240; i++) p.tick(floor)
  expect(p.p.z).toBeLessThan(-16)
  p.keys.add('Space')
  p.tick(floor)
  p.keys.clear()
  expect(p.p.y).toBeGreaterThan(43)
  for (let i = 0; i < 90; i++) p.tick(floor)
  expect(p.p.y).toBeCloseTo(43)
})
test('camera stops before wall', () => {
  const p = new Player(),
    c = new PerspectiveCamera()
  p.third = true
  p.camera(c, (x, y, z) => +(z >= 2))
  expect(c.position.z).toBeLessThan(2)
  expect(c.position.z).toBeGreaterThan(1)
})
