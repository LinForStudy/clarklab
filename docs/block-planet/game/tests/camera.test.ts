import { expect, test } from 'vitest'
import { PerspectiveCamera, Vector3 } from 'three'
import { Player } from '../src/player'

const air = () => 0
const wall = (_x: number, _y: number, z: number) => +(z === 2)
const eye = (p: Player) => p.p.clone().add(new Vector3(0, 1.57, 0))

test.each([30, 60, 144])('immediate collision and smooth recovery at %i Hz', hz => {
  const p = new Player(), c = new PerspectiveCamera()
  const original = p.p.clone()
  p.third = true
  p.camera(c, air, 7)
  expect(c.position.distanceTo(eye(p))).toBeCloseTo(7)
  p.camera(c, wall, 7)
  expect(c.position.z).toBeLessThanOrEqual(1.84)
  let previous = c.position.distanceTo(eye(p))
  for (let i = 0; i < hz; i++) {
    p.camera(c, air, 7, 1 / hz)
    const now = c.position.distanceTo(eye(p))
    expect(now).toBeGreaterThan(previous)
    expect(now - previous).toBeLessThan(60 / hz)
    previous = now
  }
  expect(previous).toBeCloseTo(7)
  p.third = false
  p.camera(c, air)
  expect(c.position).toEqual(eye(p))
  expect(p.p).toEqual(original)
})

test('smooth lateral motion, snap on teleport, sweep against a thin door', () => {
  const p = new Player(), c = new PerspectiveCamera()
  p.third = true
  p.camera(c, air, 2)
  const start = c.position.x
  p.p.x += 0.5
  p.camera(c, air, 2)
  expect(c.position.x).toBeGreaterThan(start)
  expect(c.position.x).toBeLessThan(start + 0.5)
  p.p.x = -32.5
  p.camera(c, air, 2)
  expect(c.position.distanceTo(eye(p))).toBeCloseTo(2)
  p.camera(c, (_, __, z) => z === 2 ? 50 : 0, 7, 1)
  expect(c.position.z).toBeLessThan(3)
})