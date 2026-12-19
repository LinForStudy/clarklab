import { expect, test } from 'vitest'
import { Resolution } from '../src/resolution'

function feed(r: Resolution, ms: number, n: number) {
  for (let i = 0; i < n; i++) r.sample(ms)
  return r.scale
}

test('brief dips, stable frame times and suspended tabs leave resolution unchanged', () => {
  const r = new Resolution()
  expect(feed(r, 40, 25)).toBe(1)
  r.sample(4000)
  expect(feed(r, 40, 25)).toBe(1)
  expect(feed(r, 20, 500)).toBe(1)
})

test('sustained load reduces one step at a time and recovers slowly', () => {
  const r = new Resolution()
  expect(feed(r, 40, 50)).toBe(0.75)
  expect(feed(r, 40, 200)).toBe(0.5)
  expect(feed(r, 10, 499)).toBe(0.5)
  expect(feed(r, 10, 1)).toBe(0.75)
  expect(feed(r, 10, 1000)).toBe(1)
})

test('a failed recovery doubles the next waiting period', () => {
  const r = new Resolution()
  feed(r, 40, 50)
  feed(r, 10, 500)
  expect(feed(r, 40, 50)).toBe(0.75)
  expect(feed(r, 10, 999)).toBe(0.75)
  expect(feed(r, 10, 1)).toBe(1)
})