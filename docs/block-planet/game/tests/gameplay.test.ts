import { test, expect } from 'vitest'
import { Vector3 } from 'three'
import { allowed, cast } from '../src/ray'
import { fresh, give, craft, recipes, transfer, mining } from '../src/inventory'
test('DDA face on negative axis, player exclusion', () => {
  const origin = new Vector3(0.5, 3, 0.5)
  const hit = cast(origin, new Vector3(-1, 0, 0), (x) => +(x === -2))
  expect(hit?.prev).toEqual([-1, 3, 0])
  expect(hit?.cell).toEqual([-2, 3, 0])
  expect(allowed([0, 3, 0], origin, () => 0)).toBe(false)
  expect(allowed([-1, 3, 0], origin, () => 0)).toBe(true)
})
test('craft atomically, split and merge, tool tier', () => {
  const b = fresh('探索')
  give(b, 5, 2)
  craft(b, recipes[0], false)
  expect(b[0].n).toBe(1)
  expect(b[1].n).toBe(4)
  transfer(b, 1, 9, true)
  expect(b[9].n).toBe(2)
  transfer(b, 9, 1)
  expect(b[1].n).toBe(4)
  expect(
    craft(
      b,
      recipes.find((r) => r.id === 43)!,
      true,
    ),
  ).toContain('缺')
  expect(b[1].n).toBe(4)
  expect(mining(15, 42)).toBe(Infinity)
  expect(mining(15, 43)).toBeLessThan(2)
})
