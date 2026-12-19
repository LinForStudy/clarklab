import { test, expect } from 'vitest'
import { chunk, local, dirtyNeighbors, volume } from '../src/chunk'
import { mesh } from '../src/mesh'
test('signed coordinates and neighbor updates', () => {
  for (const x of [-33, -16, -1, 0, 15, 16, 33]) expect(chunk(x) * 16 + local(x)).toBe(x)
  expect(dirtyNeighbors(-1, 16, 0)).toEqual([
    [-1, 1, 0],
    [0, 1, 0],
    [-1, 0, 0],
    [-1, 1, -1],
  ])
})
test('solid cube merges to six quads, shared boundary disappears', () => {
  const box = (end: number) =>
    mesh(
      volume((x, y, z) => +(x >= 0 && x < end && y >= 0 && y < 16 && z >= 0 && z < 16)).padded,
    )[0]
  expect(box(16).index.length).toBe(36)
  expect(box(17).index.length).toBe(30)
})
test('materials separate and water has its own batch', () => {
  const pair = (b: number) =>
    mesh(volume((x, y, z) => (y || z ? 0 : x === 0 ? 1 : x === 1 ? b : 0)).padded)
  expect(pair(2)[0].index.length).toBe(60)
  expect(pair(4)[1].index.length).toBe(30)
})
