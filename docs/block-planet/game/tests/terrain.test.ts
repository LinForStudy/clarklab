import { test, expect } from 'vitest'
import { terrain } from '../src/terrain'
import { generate } from '../src/build'
test('same seed, biome coverage and bounds', () => {
  const a = terrain('A'),
    b = terrain('A'),
    c = terrain('B'),
    set = new Set()
  for (let x = -500; x < 500; x += 13)
    for (let z = -500; z < 500; z += 13) {
      const v = a.sample(x, z)
      set.add(v.biome)
      if (v.h < 8 || v.h > 112 || v.h !== b.sample(x, z).h) throw Error('height')
    }
  expect(set.size).toBe(6)
  expect(a.hash(3, 5)).not.toBe(c.hash(3, 5))
})
test('independent halos agree including leaves, caves and ore', () => {
  const t = terrain('晨风'),
    ids = new Set()
  for (let i = -4; i <= 4; i++) {
    const a = generate(t, i, 0),
      b = generate(t, i + 1, 0)
    for (let x = i * 16 + 15; x <= i * 16 + 16; x++)
      for (let z = 0; z < 16; z++)
        for (let y = 0; y < 128; y++) {
          const id = a.read(x, y, z)
          if (id !== b.read(x, y, z)) throw Error([x, y, z].join())
          if (y < 28 || id === 6 || id === 17) ids.add(id)
        }
  }
  for (const id of [0, 12, 13, 14, 15, 16]) expect(ids.has(id)).toBe(true)
  expect(ids.has(6) || ids.has(17)).toBe(true)
})
