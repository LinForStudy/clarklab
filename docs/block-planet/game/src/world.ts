import * as T from 'three'
import { chunk, index, key } from './chunk'
import type { Layers, Edit } from './build'
import { invalidateLights } from './lighting'
import { Pool } from './pool'
import { materials } from './materials'
export class World {
  root = new T.Group()
  mats = materials()
  columns = new Map<string, { layers: Layers; group: T.Group }>()
  read = (x: number, y: number, z: number) =>
    y < 0
      ? 3
      : y >= 128
        ? 0
        : (this.columns.get(key(chunk(x), chunk(z)))?.layers[chunk(y)].data[index(x, y, z)] ?? 3)
  pool: Pool
  revision = 0
  radius = 5
  center = ''
  cx = 0
  cz = 0
  cy = 46
  get ready() {
    return this.columns.has(key(this.cx, this.cz)) && this.columns.size >= 4
  }
  edits = new Map<string, Edit>()
  private overrides=new Map<string,Map<string,Edit>>()
  changes=(x:number,z:number)=>Array.from(this.overrides.get(key(x,z))?.values()??[])
  record(edit:Edit){
    const [x,y,z]=edit,addr=[x,y,z].join()
    this.edits.set(addr,edit)
    for(let i=chunk(x-1);i<=chunk(x+1);i++)for(let j=chunk(z-1);j<=chunk(z+1);j++){
      const k=key(i,j)
      if(!this.overrides.has(k))this.overrides.set(k,new Map())
      this.overrides.get(k)!.set(addr,edit)
    }
  }
  set(x: number, y: number, z: number, id: number) {
    const col = this.columns.get(key(chunk(x), chunk(z)))
    if (!col || y < 0 || y >= 128) return false
    col.layers[chunk(y)].data[index(x, y, z)] = id
    invalidateLights(col.layers[chunk(y)].data)
    this.revision++
    this.record([x,y,z,id])
    let mask=0
    for(let layer=chunk(Math.max(0,y-1));layer<=chunk(Math.min(127,y+1));layer++)mask|=1<<layer
    for (let i = chunk(x - 1); i <= chunk(x + 1); i++)
      for (let j = chunk(z - 1); j <= chunk(z + 1); j++) {
        const k = key(i, j)
        if (this.columns.has(k) || this.pool.slots.some((s) => s.task?.k === k))
          this.pool.refresh(i, j,mask)
      }
    return true
  }
  constructor(public seed: string,public kind:import('./terrain').WorldKind='大陆') {
    this.pool = new Pool(seed, this.changes, (x, z, l) => this.accept(x, z, l),kind)
  }
  accept(x: number, z: number, layers: Layers) {
    this.revision++
    const old = this.columns.get(key(x, z))
    const group=old?.group??new T.Group()
    // A sparse worker response replaces only the edited layers and AO neighbors.
    if(old){
      for(const o of [...group.children]){
        if(o instanceof T.Mesh&&layers[o.position.y/16]){
          group.remove(o)
          o.geometry.dispose()
        }
      }
      layers.forEach((layer,y)=>old.layers[y]=layer)
    }
    group.visible = Math.max(Math.abs(x - this.cx), Math.abs(z - this.cz)) <= this.radius
    layers.forEach(({ batches, buried }, y) =>
      batches.forEach((batch, i) => {
        if (!batch.index.length) return
        const g = new T.BufferGeometry()
        for (const k of ['position', 'color', 'normal', 'uv', 'tile'] as const)
          g.setAttribute(k, new T.BufferAttribute(batch[k], k === 'tile' ? 1 : k === 'uv' ? 2 : 3))
        g.setIndex(new T.BufferAttribute(batch.index, 1))
        const obj = new T.Mesh(g, this.mats.list[i])
        obj.position.set(x * 16, y * 16, z * 16)
        obj.userData.buried = buried
        obj.visible =
          !buried ||
          (Math.max(Math.abs(x - this.cx), Math.abs(z - this.cz)) <= 2 &&
            y * 16 + 16 >= this.cy - 24)
        obj.receiveShadow = !i
        obj.castShadow =
          !i && !buried && Math.max(Math.abs(x - this.cx), Math.abs(z - this.cz)) <= 2
        group.add(obj)
      }),
    )
    // Geometry now owns the transferred buffers.
    layers.forEach(layer=>layer.batches=[])
    if(!old){
      this.columns.set(key(x, z), { layers, group })
      this.root.add(group)
    }
  }
  update(x: number, z: number, y = 46) {
    const a = chunk(x),
      b = chunk(z),
      k = key(a, b) + ':' + this.radius + ':' + chunk(y)
    if (k !== this.center) {
      this.center = k
      this.cx = a
      this.cz = b
      this.cy = y
      for (const [id, { group }] of this.columns) {
        const [cx, cz] = id.split(',').map(Number)
        const dist = Math.max(Math.abs(cx - a), Math.abs(cz - b))
        group.visible = dist <= this.radius
        for (const o of group.children) {
          if (o.userData.buried) o.visible = dist <= 2 && o.position.y + 16 >= y - 24
          else o.castShadow = dist <= 2 && o.receiveShadow
        }
        if (dist > this.radius + 2) {
          this.root.remove(group)
          group.traverse((o) => {
            if (o instanceof T.Mesh) o.geometry.dispose()
          })
          this.columns.delete(id)
          this.revision++
        }
      }
      this.pool.schedule(a, b, this.radius, (id) => this.columns.has(id))
    }
    const busy = this.pool.slots.filter((s) => s.task).length
    return (
      'Chunks ' +
      this.columns.size * 8 +
      '   Pending ' +
      (busy + this.pool.queue.length) * 8 +
      '   Workers ' +
      busy +
      '/' +
      this.pool.slots.length +
      '   Radius ' +
      this.radius
    )
  }
  dispose() {
    this.pool.dispose()
    this.root.traverse((o) => {
      if (o instanceof T.Mesh) o.geometry.dispose()
    })
    this.columns.clear()
    this.mats.dispose()
  }
}
