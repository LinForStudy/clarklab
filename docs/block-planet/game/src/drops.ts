import * as T from 'three'
import {blocks} from './blocks'
import {give,type Stack} from './inventory'
import {chunk,key} from './chunk'
import type {World} from './world'

export type Drop={id:number,x:number,y:number,z:number,delay:number}
export class Drops {
  readonly mesh=new T.InstancedMesh(new T.BoxGeometry(.26,.26,.26),new T.MeshLambertMaterial(),512)
  readonly groups=new Map<string,Set<Drop>>()
  private matrix=new T.Matrix4()
  private tint=new T.Color()
  private clock=0
  constructor(){
    this.mesh.count=0
    this.mesh.frustumCulled=false
  }
  add(d:Drop){
    const k=key(chunk(d.x),chunk(d.z))
    if(!this.groups.has(k))this.groups.set(k,new Set())
    this.groups.get(k)!.add(d)
  }
  snapshot(){return Array.from(this.groups.values()).flatMap(group=>Array.from(group,d=>({...d})))}
  update(dt:number,p:T.Vector3,w:World,bag:Stack[]){
    this.clock+=dt
    this.mesh.count=0
    let picked=0
    for(let i=chunk(p.x)-2;i<=chunk(p.x)+2;i++)for(let j=chunk(p.z)-2;j<=chunk(p.z)+2;j++){
      const k=key(i,j),set=this.groups.get(k)
      if(!set||!w.columns.has(k))continue
      for(const d of set){
        d.delay=Math.max(0,d.delay-dt)
        const y=Math.max(.18,d.y-Math.min(.48,dt*5))
        const below=w.read(Math.floor(d.x),Math.floor(y-.16),Math.floor(d.z))
        if(!below||below===4||below===34)d.y=y
        else d.y=Math.max(d.y,Math.floor(y-.16)+1.16)
        const range=Math.hypot(d.x-p.x,d.z-p.z,d.y-p.y-.7)
        if(!d.delay&&range<2.35&&give(bag,d.id)){
          picked=d.id;set.delete(d);continue
        }
        if(this.mesh.count>=512)continue
        const n=this.mesh.count++
        this.matrix.makeRotationY(this.clock*1.5).setPosition(d.x,d.y+.08+.07*Math.sin(this.clock*3+d.x),d.z)
        this.mesh.setMatrixAt(n,this.matrix)
        this.mesh.setColorAt(n,this.tint.set('#'+(blocks[d.id]?.color??'e5c78f')))
      }
      if(!set.size)this.groups.delete(k)
    }
    this.mesh.instanceMatrix.needsUpdate=true
    if(this.mesh.instanceColor)this.mesh.instanceColor.needsUpdate=true
    return picked
  }
  clear(){this.groups.clear();this.mesh.count=0}
  dispose(){this.clear();this.mesh.geometry.dispose();this.mesh.material.dispose();this.mesh.dispose()}
}