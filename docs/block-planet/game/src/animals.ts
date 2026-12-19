import * as T from 'three'
import {take,type Stack} from './inventory'
import { chunk, key } from './chunk'
import { terrain } from './terrain'
import type { World } from './world'
export const species = ['牛', '绵羊', '鸡', '兔子', '狐狸', '鹿', '乌龟', '鱼']
export function kind(biome: string, hash: number) {
  const choices =
    biome === '海洋'
      ? [7]
      : biome === '沼泽'
        ? [6, 7]
        : biome === '森林'
          ? [4, 5, 3]
          : biome === '雪山'
            ? [3, 4]
            : biome === '沙漠'
              ? [3]
              : [0, 1, 2, 3]
  return choices[hash % choices.length]
}
type Action = 'IDLE' | 'WANDER' | 'FOLLOW' | 'SEEK_FOOD' | 'SLEEP' | 'FLEE'
export type Companion={home:string,type:number,x:number,y:number,z:number,follow:boolean}
type Animal = {
  type: number
  x: number
  y: number
  z: number
  angle: number
  state: Action
  next: number
  phase: number
}
const colors = [0x935336, 0xfff4d9, 0xffffff, 0xc2987d, 0xe36827, 0xba7741, 0x58944b, 0xff953c]
export class Animals {
  friends=new Map<string,Companion>()
  care(w:World,p:T.Vector3,held:Stack,creative:boolean){
    let target='',range=4.5
    for(const [id,m] of this.animals){
      const distance=Math.hypot(m.x-p.x,m.y-p.y,m.z-p.z)
      if(distance>=range)continue
      let clear=true
      for(let i=1;i<distance*4;i++){
        const t=i/(distance*4)
        const block=w.read(Math.floor(p.x+(m.x-p.x)*t),Math.floor(p.y+1.5+(m.y-p.y-1)*t),Math.floor(p.z+(m.z-p.z)*t))
        if(block&&block!==4&&block!==34){clear=false;break}
      }
      if(clear){target=id;range=distance}
    }
    const animal=this.animals.get(target)
    if(!animal)return '请靠近一只动物'
    const friend=this.friends.get(target)
    const name=species[animal.type]
    animal.next=0
    if(friend){
      friend.follow=!friend.follow
      return name+(friend.follow?'开始跟随':'留在原地')
    }
    if(held.id!==1||!held.n)return '手持草地，按 G 喂食'+name
    if(!creative)take(held)
    const {type,x,y,z}=animal
    this.friends.set(target,{home:target,type,x,y,z,follow:true})
    return name+'成为伙伴 · G 切换跟随'
  }
  animals = new Map<string, Animal>()
  mesh = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 480)
  matrix = new T.Matrix4()
  local = new T.Matrix4()
  color = new T.Color()
  elapsed = 0
  nextSpawn = 0
  gen: ReturnType<typeof terrain>
  constructor(seed: string,kind:import('./terrain').WorldKind='大陆') {
    this.gen = terrain(seed,kind)
    this.mesh.frustumCulled = false
    this.mesh.count = 0
    this.mesh.castShadow = true
  }
  spawn(w: World, p: T.Vector3) {
    const a = chunk(p.x),
      b = chunk(p.z)
    for (const [id, m] of this.animals)
      if (Math.hypot(m.x - p.x, m.z - p.z) > 65) this.animals.delete(id)
    for(const [id,f] of this.friends){
      if(this.animals.has(id)||Math.hypot(f.x-p.x,f.z-p.z)>48||!w.columns.has(key(chunk(f.x),chunk(f.z))))continue
      if(this.animals.size>=24){
        const wild=Array.from(this.animals.keys()).find(k=>!this.friends.has(k))
        if(!wild)break
        this.animals.delete(wild)
      }
      this.animals.set(id,{...f,angle:0,state:'IDLE',next:0,phase:0})
    }
    for (let i = -3; i <= 3; i++)
      for (let j = -3; j <= 3; j++) {
        const id = key(a + i, b + j)
        if (this.animals.size >= 24 || this.friends.has(id) || this.animals.has(id) || !w.columns.has(id)) continue
        const r = this.gen.hash(a + i, b + j)
        if (r % 3 === 0 && (i || j)) continue
        const x = 16 * (a + i) + 2 + ((r >>> 4) % 12),
          z = 16 * (b + j) + 2 + ((r >>> 12) % 12)
        const { h, biome } = this.gen.sample(x, z)
        const type = kind(biome, r >>> 9)
        const y = type === 7 ? 39 : h + 1
        if (type === 7 ? w.read(x, y, z) !== 4 : w.read(x, y, z) !== 0 || !w.read(x, y - 1, z))
          continue
        this.animals.set(id, {
          type,
          x: x + 0.5,
          y,
          z: z + 0.5,
          angle: r % 6,
          state: 'IDLE',
          next: 0,
          phase: 0,
        })
      }
  }
  update(dt: number, w: World, p: T.Vector3, night: boolean, food: boolean) {
    this.elapsed += dt
    if (this.elapsed >= this.nextSpawn) {
      this.nextSpawn = this.elapsed + 1
      this.spawn(w, p)
    }
    this.mesh.count = 0
    for (const [home,m] of this.animals) {
      const friend=this.friends.get(home)
      const dist = Math.hypot(p.x - m.x, p.z - m.z)
      if (dist > 48) continue
      if (m.next <= this.elapsed) {
        const r = this.gen.hash(Math.floor(m.x), Math.floor(this.elapsed))
        m.state = night
          ? 'SLEEP'
          : friend?friend.follow&&dist>1.8?'FOLLOW':'IDLE'
          : dist < 1.5
            ? 'FLEE'
            : food && dist < 10
              ? dist < 4
                ? 'SEEK_FOOD'
                : 'FOLLOW'
              : r % 4
                ? 'WANDER'
                : 'IDLE'
        m.next = this.elapsed + (friend?.follow?.25:1+(r%30)/10)
        m.angle =
          m.state === 'WANDER'
            ? (r % 63) / 10
            : Math.atan2(p.x - m.x, p.z - m.z) + (m.state === 'FLEE' ? Math.PI : 0)
      }
      if (m.state !== 'IDLE' && m.state !== 'SLEEP') {
        const ds = dt * (friend?Math.min(5,dist):m.state === 'FLEE' ? 2.5 : 0.8),
          x = m.x + Math.sin(m.angle) * ds,
          z = m.z + Math.cos(m.angle) * ds
        const i = Math.floor(x),
          k = Math.floor(z)
        let y = m.y
        if (m.type !== 7) {
          const obstacle=w.read(i,y,k)
          if(obstacle===35||obstacle===36||obstacle>=50&&obstacle<=65){m.angle+=1.8;this.draw(m,!!friend);continue}
          if (obstacle) y++
          else if (!w.read(i, y - 1, k)) y--
        }
        if (
          m.type === 7
            ? w.read(i, y, k) === 4
            : !w.read(i, y, k) &&
              !w.read(i, y + 1, k) &&
              w.read(i, y - 1, k) !== 4 &&
              w.read(i, y - 1, k)
        ) {
          m.x = x
          m.z = z
          m.y = y
          m.phase += ds * 8
        } else m.angle += 1.8
      }
      if(friend){friend.x=m.x;friend.y=m.y;friend.z=m.z}
      this.draw(m,!!friend)
    }
    this.mesh.instanceMatrix.needsUpdate = true
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true
  }
  draw(m: Animal,tame=false) {
    const t = m.type,
      c = colors[t],
      size = [1, 0.85, 0.49, 0.51, 0.63, 1, 0.6, 0.46][t],
      dark = 0x332b35
    this.matrix
      .makeRotationY(m.angle)
      .scale(scale.set(size, size * (m.state === 'SLEEP' ? 0.55 : 1), size))
      .setPosition(m.x, m.y, m.z)
    const box = (
      color: number,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
    ) => {
      const i = this.mesh.count++
      this.local.makeScale(w, h, d).setPosition(x, y, z).premultiply(this.matrix)
      this.mesh.setMatrixAt(i, this.local)
      this.mesh.setColorAt(i, this.color.set(color))
    }
    if(tame)box(0xffd545,0,t===7?.6:2.05,0,.19,.19,.19)
    if (t === 7) {
      box(c, 0, 0, 0, 0.5, 0.65, 1.2)
      box(0xffde67, 0, 0, -0.7, 0.14, 0.78, 0.4)
      return
    }
    const low = t === 6
    box(c, 0, low ? 0.36 : 0.73, 0, t === 1 ? 0.98 : 0.78, low ? 0.4 : 0.72, 1.16)
    box(low ? 0x9eb845 : c, 0, low ? 0.4 : 1.03, 0.63, 0.61, 0.57, 0.56)
    for (const s of [-1, 1]) {
      box(dark, s * 0.17, low ? 0.49 : 1.1, 0.92, 0.07, 0.09, 0.04)
      if (t === 3 || t === 5 || t === 4)
        box(t === 5 ? dark : c, s * 0.2, 1.4, 0.64, 0.15, t === 4 ? 0.27 : 0.68, 0.16)
      if (t === 5) box(dark, s * 0.31, 1.59, 0.64, 0.32, 0.1, 0.12)
      if (t === 0) box(0xfff7d2, s * 0.32, 1.34, 0.64, 0.14, 0.22, 0.16)
      for (const j of [-1, 1])
        box(
          t === 2 ? 0xffb823 : dark,
          s * 0.28,
          low ? 0.14 : 0.24,
          j * 0.37 + s * j * 0.11 * Math.sin(m.phase),
          0.17,
          low ? 0.27 : 0.48,
          0.17,
        )
    }
    if (t === 2) {
      box(0xf04128, 0, 1.39, 0.7, 0.16, 0.21, 0.22)
      box(0xffae20, 0, 0.96, 0.98, 0.25, 0.13, 0.2)
    }
    if (t === 4) box(0xffdfbf, 0, 0.8, -0.81, 0.34, 0.37, 0.72)
    if (t === 0) box(0xffcab6, 0, 0.9, 0.96, 0.44, 0.23, 0.14)
    if (t === 1) box(0xb6a598, 0, 1, 0.89, 0.5, 0.42, 0.12)
  }
  dispose() {
    this.mesh.dispose()
    this.mesh.geometry.dispose()
    this.mesh.material.dispose()
  }
}
const scale = new T.Vector3()
