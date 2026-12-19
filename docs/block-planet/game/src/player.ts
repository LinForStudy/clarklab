import { Vector3, PerspectiveCamera } from 'three'
import {geometryAt} from './shapes'
const unit=[[0,0,0,1,1,1]]
export type ReadBlock = (x: number, y: number, z: number) => number
export class Player {
  p = new Vector3(0.5, 46, 0.5)
  flying = false
  exhausted = false
  yaw = 0
  pitch = -0.24
  third = false
  vy = 0
  grounded = false
  stride = 0
  keys = new Set<string>()
  dir = new Vector3()
  // Vertical capsule against nearby unit boxes
  hits(read: ReadBlock, x: number, y: number, z: number, r = 0.3, h = 1.8) {
    for (let i = Math.floor(x - r); i <= x + r; i++)
      for (let j = Math.floor(y); j < y + h; j++)
        for (let k = Math.floor(z - r); k <= z + r; k++) {
          const id = read(i, j, k)
          if (!id || id === 4 || id===34) continue
          for(const box of geometryAt(id,i,j,k,read)??unit){
            const dx=Math.max(i+box[0]-x,0,x-i-box[3])
            const dz=Math.max(k+box[2]-z,0,z-k-box[5])
            const dy=Math.max(j+box[1]-y-h+r,0,y+r-j-box[4])
            if(dx*dx+dy*dy+dz*dz<r*r-1e-9)return true
          }
        }
    return false
  }
  tick(read: ReadBlock) {
    const { p, keys } = this,
      key = (k: string) => Number(keys.has(k))
    const wet = read(Math.floor(p.x), Math.floor(p.y + 0.55), Math.floor(p.z)) === 4
    const a = key('KeyD') - key('KeyA'),
      b = key('KeyS') - key('KeyW')
    const speed =
      (this.flying ? 11 : wet ? 3 : key('ShiftLeft') && !this.exhausted ? 8 : 4.8) /
      60 /
      Math.max(1, Math.hypot(a, b))
    const c = Math.cos(this.yaw),
      s = Math.sin(this.yaw)
    const move = (axis: 'x' | 'z', d: number) => {
      if (!d) return
      p[axis] += d
      if (this.hits(read, p.x, p.y, p.z)) {
        if(this.grounded&&!this.flying){
          for(const rise of [.501,1.001]){
            if(!this.hits(read,p.x,p.y+rise,p.z)&&
              !this.hits(read,p.x-(axis==='x'?d:0),p.y+rise,p.z-(axis==='z'?d:0))){
              p.y+=rise
              return
            }
          }
        }
        p[axis]-=d
      }
    }
    move('x', (a * c + b * s) * speed)
    move('z', (b * c - a * s) * speed)
    this.stride = a || b ? this.stride + speed * 3 : 0
    if (key('Space') && (this.grounded || wet)) this.vy = wet ? 4 : 8
    this.vy = Math.max(wet ? -2 : -24, this.vy - (wet ? 7 : 24) / 60)
    if (this.flying) this.vy = (key('Space') - key('ShiftLeft')) * 9
    if (p.y >= 150 && this.vy > 0) this.vy = 0
    let dy = this.vy / 60
    this.grounded = false
    if (this.hits(read, p.x, p.y + dy, p.z)) {
      this.grounded = dy < 0
      for (let n = 0; n < 10; n++) {
        dy *= 0.5
        if (!this.hits(read, p.x, p.y + dy, p.z)) p.y += dy
      }
      this.vy = 0
    } else p.y += dy
  }
  private arm = 0
  private follow = new Vector3()
  private tracking = false
  camera(cam: PerspectiveCamera, read: ReadBlock, distance = 4.5, dt = 1 / 60) {
    cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ')
    cam.position.copy(this.p)
    cam.position.y += 1.57
    if (!this.third) {
      this.tracking = false
      return
    }
    const q = cam.position
    const goal = Number.isFinite(distance) ? Math.min(7, Math.max(2, distance)) : 4.5
    if (!this.tracking || this.follow.distanceToSquared(q) > 9) {
      this.follow.copy(q)
      this.arm = goal
      this.tracking = true
    }
    this.follow.lerp(q, 1 - Math.exp(-18 * dt))
    this.arm += (goal - this.arm) * (1 - Math.exp(-9 * dt))
    // Sweep the full smoothed offset from the actual eye, including shoulder and motion lag.
    cam.getWorldDirection(this.dir).negate()
    this.dir.x += Math.cos(this.yaw) * 0.2375
    this.dir.z -= Math.sin(this.yaw) * 0.2375
    this.dir.y += 0.1125
    this.dir.setLength(this.arm).add(this.follow).sub(q)
    const steps = Math.max(1, Math.ceil(this.dir.length() / 0.075))
    this.dir.divideScalar(steps)
    for (let i = 0; i < steps; i++) {
      q.add(this.dir)
      if (this.hits(read, q.x, q.y - 0.16, q.z, 0.16, 0.32)) {
        q.sub(this.dir)
        this.arm *= i / steps
        this.follow.copy(this.p)
        this.follow.y += 1.57
        break
      }
    }
  }
}
