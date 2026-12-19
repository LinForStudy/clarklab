import { expect, test } from 'vitest'
import { validate, type Save } from '../src/save'
import { fresh } from '../src/inventory'
import { Sandbox } from '../src/sandbox'
import { PerspectiveCamera } from 'three'
import { Player } from '../src/player'
import type { World } from '../src/world'
test('version, position, block ids and stack checks', () => {
  const s: Save = {
    id: 'a',
    seed: 'b',
    version: 3,
    kind:'大陆',
    chests:[],friends:[],
    drops:[],
    name: 'test',
    updated: 0,
    bag: fresh('创造'),
    mode: '创造',
    position: [0, 46, 0],
    slot: 0,
    seconds: 0,
    yaw: 0,
    pitch: 0,
    flying: false,
    third: false,
    weather: '晴',
    energy: 100,
    visited: [],
    beacons: [],
    edits: [],
  }
  expect(validate(s)).toBe(s)
  expect(validate({...s,version:1})).toMatchObject({version:3,drops:[],chests:[],friends:[]})
  expect(()=>validate({...s,drops:[{id:33,x:0,y:1,z:1,delay:0}]})).toThrow()
  expect(() => validate({ ...s, version: 4 })).toThrow()
  expect(() => validate({ ...s, edits: [[0, 0, 0, 33]] })).toThrow()
  expect(() => validate({ ...s, position: [NaN, 2, 0] })).toThrow()
  s.bag[0].n = 65
  expect(() => validate(s)).toThrow()
})
test('hold to mine, collect and spend the same block', () => {
  const a = new Player(),
    cam = new PerspectiveCamera(),
    sb = new Sandbox(),
    bag = fresh('探索')
  a.pitch = -1.55
  a.camera(cam, () => 0)
  let block = 1
  const w = {
    read: (_: number, y: number) => (y < 45 ? 2 : y === 45 ? block : 0),
    set: (x: number, y: number, z: number, id: number) => {
      expect(y).toBe(45)
      block = id
      return true
    },
  } as unknown as World
  sb.down = true
  for (let i = 0; i < 6; i++) sb.update(0.1, w, a, cam, bag, '探索', 0)
  expect(block).toBe(0)
  expect(bag[0].n).toBe(0)
  expect(sb.drops.snapshot()).toHaveLength(1)
  Object.assign(w,{columns:new Map([['0,0',true]])})
  sb.drops.update(.3,a.p,w,bag)
  expect(bag[0]).toEqual({ id: 1, n: 1 })
  sb.place = true
  sb.update(0.1, w, a, cam, bag, '探索', 0)
  expect(block).toBe(1)
  expect(bag[0].n).toBe(0)
  sb.dispose()
})
