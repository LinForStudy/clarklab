import { Group, PointLight, Vector3 } from 'three'
import { chunk, key } from './chunk'
import type { World } from './world'

const sources = new WeakMap<Uint16Array, number[]>()
export const invalidateLights = (data: Uint16Array) => sources.delete(data)

function emitters(data: Uint16Array) {
  let indices = sources.get(data)
  if (!indices) {
    indices = []
    for (let i = 0; i < data.length; i++)
      if (data[i] === 28 || data[i] === 34 || data[i] === 39) indices.push(i)
    sources.set(data, indices)
  }
  return indices
}

// A fixed light count avoids recompiling the terrain material as lamps enter view.
export class LocalLights extends Group {
  readonly lamps = Array.from({ length: 4 }, () => new PointLight(0xffbd60, 0, 9, 2))
  private previous?: World
  private stamp = ''
  constructor() {
    super()
    this.add(...this.lamps)
  }
  update(world: World, p: Vector3) {
    const stamp = [world.revision, Math.floor(p.x), Math.floor(p.y), Math.floor(p.z)].join()
    if (this.previous === world && this.stamp === stamp) return
    this.previous = world
    this.stamp = stamp
    const nearest: {pos: Vector3; d: number; id: number}[] = []
    for (let x = chunk(p.x - 16); x <= chunk(p.x + 16); x++)
      for (let z = chunk(p.z - 16); z <= chunk(p.z + 16); z++) {
        const col = world.columns.get(key(x, z))
        if (!col) continue
        for (let y = Math.max(0, chunk(p.y - 16)); y <= Math.min(7, chunk(p.y + 16)); y++) {
          const data = col.layers[y].data
          for (const i of emitters(data)) {
            const id = data[i]
            const pos = new Vector3(x*16+(i&15)+0.5, y*16+(i>>8)+(id===34?0.9:id===39?1.1:0.55), z*16+((i>>4)&15)+0.5)
            const d = pos.distanceToSquared(p)
            if (d >= 256 || (nearest.length === 4 && d >= nearest[3].d)) continue
            nearest.push({pos,d,id})
            nearest.sort((a,b)=>a.d-b.d)
            if (nearest.length > 4) nearest.pop()
          }
        }
      }
    this.lamps.forEach((lamp,i)=>{
      const target = nearest[i]
      if (!target) { lamp.intensity = 0; return }
      lamp.position.copy(target.pos)
      lamp.color.setHex(target.id === 39 ? 0xffeb94 : target.id === 28 ? 0xffca75 : 0xffa452)
      lamp.intensity = (target.id === 34 ? 9 : 16) * Math.min(1,(256-target.d)/96)
    })
  }
}