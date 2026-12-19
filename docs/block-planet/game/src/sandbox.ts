import * as T from 'three'
import {facing,isDoor} from './shapes'
import { blocks } from './blocks'
import { cast, allowed } from './ray'
import {Drops} from './drops'
import { mining, take, type Mode, type Stack } from './inventory'
import type { World } from './world'
import type { Player } from './player'
export class Sandbox {
  openChest?:(key:string)=>void
  canBreak?:(key:string)=>boolean
  drops=new Drops()
  outline = new T.LineSegments(
    new T.EdgesGeometry(new T.BoxGeometry(1.005, 1.005, 1.005)),
    new T.LineBasicMaterial({ color: 0xfff7bc }),
  )
  direction = new T.Vector3()
  click = false
  down = false
  place = false
  time = 0
  last = ''
  message = ''
  until = 0
  notify(text: string) {
    this.message = text
    this.until = performance.now() + 1300
  }
  near(w: World, p: Player) {
    const [x, y, z] = p.p.toArray().map(Math.floor)
    for (let i = x - 3; i <= x + 3; i++)
      for (let j = y - 2; j <= y + 2; j++)
        for (let k = z - 3; k <= z + 3; k++) if (w.read(i, j, k) === 27) return true
    return false
  }
  update(
    dt: number,
    w: World,
    a: Player,
    c: T.PerspectiveCamera,
    bag: Stack[],
    mode: Mode,
    slot: number,
  ) {
    const hit = cast(c.position, c.getWorldDirection(this.direction), w.read, 11)
    const place = this.place
    this.place = false
    const creative = mode === '创造',
      hitOnce = creative && this.click
    this.click = false
    this.outline.visible = false
    let title = ''
    if (hit) {
      const [x, y, z] = hit.cell
      const part=hit.part
      if(part){
        this.outline.position.set(x+(part[0]+part[3])/2,y+(part[1]+part[4])/2,z+(part[2]+part[5])/2)
        this.outline.scale.set(part[3]-part[0],part[4]-part[1],part[5]-part[2])
      }else{
        this.outline.position.set(x+.5,y+.5,z+.5)
        this.outline.scale.setScalar(1)
      }
      if (this.outline.position.distanceTo(a.p) < 6.5) {
        this.outline.visible = true
        const key = hit.cell.join()
        if (this.last !== key || !this.down) this.time = 0
        this.last = key
        const held = bag[slot],
          id = hit.id
        title = blocks[id].name
        const bottom=y-(id>=58?1:0)
        const lower=id>=58?id-8:id
        const paired=isDoor(id)&&w.read(x,bottom,z)===lower&&w.read(x,bottom+1,z)===lower+8
        if(paired)title+=' · 右键开关'
        if(id===26)title+=' · 右键储物'
        if(place&&id===26){
          this.openChest?.(key)
          return title
        }
        if(place&&paired){
          const next=lower<54?lower+4:lower-4
          const preview=(i:number,j:number,k:number)=>i===x&&k===z&&j>=bottom&&j<=bottom+1?
            next+(j-bottom)*8:w.read(i,j,k)
          if(a.hits(preview,a.p.x,a.p.y,a.p.z))this.notify('请先离开门口')
          else{
            w.set(x,bottom,z,next)
            w.set(x,bottom+1,z,next+8)
          }
        }else if (place && hit.prev && held.id && blocks[held.id]) {
          const [i,j,k]=hit.prev
          const door=held.id===36,turn=facing(a.yaw)
          const placed=door?50+turn:held.id===46?46+turn:held.id
          if (allowed(hit.prev, a.p, w.read) && (!door||allowed([i,j+1,k],a.p,w.read)) && w.set(i,j,k,placed)) {
            if(door)w.set(i,j+1,k,placed+8)
            if (!creative) take(held)
          } else this.notify('这里放不下')
        }
        if ((this.down || hitOnce) && blocks[id].mineable) {
          this.time += dt
          const delay = creative ? 0 : mining(id, held.id)
          if (!isFinite(delay)) title += ' · 需要更好的镐'
          else if (this.time >= delay) {
            if(id===26&&this.canBreak&&!this.canBreak(key)){
              this.notify('请先取出箱内物品')
            }else if (w.set(x, y, z, 0)) {
              if(paired)w.set(x,y===bottom?bottom+1:bottom,z,0)
              if(!creative)this.drops.add({id:blocks[id].dropItem,x:x+.5,y:y+.5,z:z+.5,delay:.24})
            }
            this.time = 0
            this.down = false
          } else title += ' · ' + Math.floor((100 * this.time) / delay) + '%'
        }
      }
    }
    if (!this.outline.visible) this.time = 0
    return performance.now() < this.until ? this.message : title
  }
  dispose() {
    this.drops.dispose()
    this.outline.geometry.dispose()
    this.outline.material.dispose()
  }
}
