import type { Vector3 } from 'three'
import type { ReadBlock } from './player'
import {geometryAt,type Part} from './shapes'
function intersection(start:number[],dir:number[],cell:number[],box:Part,range:number){
  let near=0,far=range,axis=-1
  for(let i=0;i<3;i++){
    const lo=cell[i]+box[i]-start[i],hi=cell[i]+box[i+3]-start[i]
    if(!dir[i]){if(lo>0||hi<0)return;continue}
    const a=lo/dir[i],b=hi/dir[i]
    if(Math.min(a,b)>near){near=Math.min(a,b);axis=i}
    far=Math.min(far,Math.max(a,b))
    if(near>far)return
  }
  return {near,axis}
}
export type Point = [number, number, number]
export function cast(o: Vector3, d: Vector3, read: ReadBlock, range = 6) {
  const start = o.toArray(),
    dir = d.toArray(),
    cell = start.map(Math.floor) as Point
  const step = dir.map(Math.sign),
    delta = dir.map((x) => Math.abs(1 / x))
  const next = dir.map((v, i) => (v ? (cell[i] + (v > 0 ? 1 : 0) - start[i]) / v : Infinity))
  let prev: Point | undefined
  while (true) {
    const id = read(...cell)
    if (id && id !== 4){
      const shape=geometryAt(id,...cell,read)
      if(!shape)return {cell,prev,id}
      let distance=Infinity,axis=-1,part:Part|undefined
      for(const box of shape){
        const hit=intersection(start,dir,cell,box,range)
        if(hit&&hit.near<distance){distance=hit.near;axis=hit.axis;part=box}
      }
      if(part){
        if(axis>=0){prev=[...cell];prev[axis]-=step[axis]}
        return {cell,prev,id,part}
      }
    }
    const k = next[0] < next[1] ? (next[0] < next[2] ? 0 : 2) : next[1] < next[2] ? 1 : 2
    if (next[k] > range) return
    prev = [...cell]
    cell[k] += step[k]
    next[k] += delta[k]
  }
}
export function allowed(cell: Point, p: Vector3, read: ReadBlock) {
  const [x, y, z] = cell,
    id = read(x, y, z)
  return (
    y >= 0 &&
    y < 128 &&
    (!id || id === 4) &&
    (x + 1 <= p.x - 0.3 ||
      x >= p.x + 0.3 ||
      z + 1 <= p.z - 0.3 ||
      z >= p.z + 0.3 ||
      y + 1 <= p.y ||
      y >= p.y + 1.8)
  )
}
