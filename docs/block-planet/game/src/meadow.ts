import * as T from 'three'
import { chunk, key } from './chunk'
import type { Terrain } from './terrain'
import type { World } from './world'
// Cosmetic grass and flowers follow the current surface, including edits.
export class Meadow {
  mesh = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 5400)
  last = ''
  constructor() {
    this.mesh.frustumCulled = false
    this.mesh.count = 0
    this.mesh.receiveShadow = true
  }
  update(w: World, t: Terrain, p: T.Vector3) {
    const a = chunk(p.x),
      b = chunk(p.z),
      stamp = [a, b, w.revision].join()
    if (this.last === stamp || !w.ready || w.pool.queue.length > 12) return
    this.last = stamp
    const color = new T.Color(),
      mat = new T.Matrix4()
    this.mesh.count = 0
    const box = (x: number, y: number, z: number, width: number, h: number, c: number) => {
      const i = this.mesh.count++
      this.mesh.setMatrixAt(i, mat.makeScale(width, h, width).setPosition(x, y, z))
      this.mesh.setColorAt(i, color.set(c))
    }
    for (let i = a - 2; i <= a + 2; i++)
      for (let j = b - 2; j <= b + 2; j++) {
        if (!w.columns.has(key(i, j))) continue
        for (let u = i * 16; u < i * 16 + 16; u++)
          for (let v = j * 16; v < j * 16 + 16; v++) {
            const r = t.hash(u + 13, v - 4)
            if (r % 6 || this.mesh.count > 5395) continue
            const y = t.sample(u, v).h + 1
            if (w.read(u, y - 1, v) !== 1 || w.read(u, y, v)) continue
            const x = u + 0.25 + ((r >>> 6) % 50) / 100,
              z = v + 0.25 + ((r >>> 14) % 50) / 100
            if (r % 30 === 0) {
              box(x, y + 0.15, z, 0.056, 0.3, 0x43773a)
              box(
                x,
                y + 0.33,
                z,
                0.21,
                0.14,
                [0xff6670, 0xffcd35, 0xfff4ce, 0x9580ff][(r >>> 16) % 4],
              )
              box(x, y + 0.42, z, 0.085, 0.06, 0xffba37)
            } else {
              box(x, y + 0.1, z, 0.08, 0.2, 0x70aa37)
              box(x + 0.07, y + 0.065, z + 0.06, 0.09, 0.13, 0xb1d94d)
            }
          }
      }
    this.mesh.instanceMatrix.needsUpdate = true
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true
  }
  dispose() {
    this.mesh.dispose()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
  }
}
