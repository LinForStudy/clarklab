import { blocks } from './blocks'
export type Stack = { id: number; n: number }
export type Mode = '创造' | '探索' | '和平生存'
export const tools = ['木棍', '木镐', '石镐', '铁镐', '斧头', '铲子']
export const label = (id: number) => id ? blocks[id]?.name || tools[id - 40] : ''
export type Recipe = { id: number; n: number; cost: number[][]; bench: boolean }
function recipe(id: number, n: number, cost: number[][], bench = false) {
  return { id, n, cost, bench }
}
export const recipes: Recipe[] = [
  ...[5, 9, 10, 29].map((i) => recipe(18, 4, [[i, 1]])),
  recipe(40, 4, [[18, 2]]),
  recipe(27, 1, [[18, 4]]),
  ...[18, 3, 13].map((id, i) =>
    recipe(
      41 + i,
      1,
      [
        [id, 3],
        [40, 2],
      ],
      true,
    ),
  ),
  recipe(
    44,
    1,
    [
      [18, 3],
      [40, 2],
    ],
    true,
  ),
  recipe(45, 1, [
    [18, 1],
    [40, 2],
  ]),
  recipe(26, 1, [[18, 8]], true),
  recipe(34, 4, [
    [12, 1],
    [40, 1],
  ]),
  recipe(11, 3, [
    [7, 3],
    [12, 1],
  ]),
  recipe(19, 4, [[3, 4]]),
  recipe(
    35,
    3,
    [
      [40, 2],
      [18, 4],
    ],
    true,
  ),
  recipe(36, 1, [[18, 6]], true),
  recipe(
    28,
    1,
    [
      [34, 1],
      [13, 2],
    ],
    true,
  ),
  recipe(25, 4, [
    [24, 3],
    [12, 1],
  ]),
  recipe(37, 2, [[18, 3]]),
  recipe(46, 4, [[18, 6]], true),
  recipe(66, 1, [[18,3],[40,4]], true),
  recipe(67, 1, [[18,2],[40,3]], true),
]
export function fresh(mode: Mode) {
  const ids = mode === '创造' ? [1, 5, 18, 19, 11, 25, 28, 7, 8] : []
  return Array.from({ length: 36 }, (_, i) => ({ id: ids[i] || 0, n: ids[i] ? 64 : 0 }))
}
export function take(s: Stack, n = 1) {
  s.n -= n
  if (!s.n) s.id = 0
}
export function give(slots: Stack[], id: number, n = 1) {
  if (slots.reduce((sum, s) => sum + (!s.id || s.id === id ? 64 - s.n : 0), 0) < n) return false
  for (const pass of [id, 0])
    for (const s of slots)
      if (s.id === pass) {
        const amount = Math.min(n, 64 - s.n)
        s.id = id
        s.n += amount
        n -= amount
        if (!n) return true
      }
  return false
}
export function craft(bag: Stack[], r: Recipe, bench: boolean) {
  if (r.bench && !bench) return '请先靠近工作台'
  const draft = bag.map((s) => ({ ...s }))
  for (const [id, n] of r.cost) {
    let left = n
    for (const s of draft)
      if (s.id === id && left) {
        const amount = Math.min(left, s.n)
        take(s, amount)
        left -= amount
      }
    if (left) return '还缺 ' + label(id) + ' × ' + left
  }
  if (!give(draft, r.id, r.n)) return '背包已满'
  bag.splice(0, 36, ...draft)
  return '获得 ' + label(r.id) + ' × ' + r.n
}
export function transfer(bag: Stack[], i: number, j: number, split = false) {
  if (i === j || !bag[i]?.id || !bag[j]) return
  const a = bag[i],
    b = bag[j]
  if (!b.id || a.id === b.id) {
    const n = Math.min(split ? Math.ceil(a.n / 2) : a.n, 64 - b.n)
    b.id = a.id
    b.n += n
    take(a, n)
  } else if (!split) {
    bag[i] = b
    bag[j] = a
  }
}
export function mining(id: number, tool: number) {
  const required = id === 15 || id === 16 ? 43 : id === 13 || id === 14 ? 42 : id === 12 ? 41 : 0
  const pick = tool >= 41 && tool <= 43
  if (required && (!pick || tool < required)) return Infinity
  const fast =
    (pick && [3, 12, 13, 14, 15, 16, 19].includes(id)) ||
    (tool === 44 && [5, 9, 10, 18, 29].includes(id)) ||
    (tool === 45 && [1, 2, 7, 8].includes(id))
  return blocks[id].hardness / (fast ? 4 : 1)
}
