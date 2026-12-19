import { expect, test } from 'vitest'
import { clock } from '../src/climate'
import { kind } from '../src/animals'
test('twenty minute cycle with daylight and night', () => {
  expect(clock(1200)).toEqual(clock(0))
  expect(clock(150).day).toBe(1)
  expect(clock(750).day).toBe(0)
})
test('eight species across habitats', () => {
  const ids = new Set(
    ['草原', '海洋', '森林', '沼泽'].flatMap((b) => [0, 1, 2, 3].map((n) => kind(b, n))),
  )
  expect(ids.size).toBe(8)
})
