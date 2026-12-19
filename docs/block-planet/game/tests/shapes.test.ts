import {expect,test} from 'vitest'
import {PerspectiveCamera,Vector3} from 'three'
import {Player} from '../src/player'
import {cast} from '../src/ray'
import {mesh} from '../src/mesh'
import {volume} from '../src/chunk'
import {Sandbox} from '../src/sandbox'
import {fresh} from '../src/inventory'
import type {World} from '../src/world'
test('slab mesh, capsule and DDA agree on the top height',()=>{
 const read=(x:number,y:number,z:number)=>y<0?3:!x&&!y&&!z?37:0
 const meshData=mesh(volume((x,y,z)=>y<0?0:read(x,y,z)).padded)[0]
 expect(Math.max(...meshData.position.filter((_,i)=>i%3===1))).toBe(.5)
 const p=new Player();p.p.y=2
 for(let i=0;i<80;i++)p.tick(read)
 expect(p.p.y).toBeCloseTo(.5)
 expect(cast(new Vector3(.5,.8,2),new Vector3(0,0,-1),read)).toBeUndefined()
 expect(cast(new Vector3(.5,.3,2),new Vector3(0,0,-1),read)?.id).toBe(37)
})
test('fence rails join across a negative chunk edge, gaps stay open',()=>{
 const read=(x:number,y:number,z:number)=>y||z?0:x===-1||x===0?35:0
 const aim=(y:number)=>cast(new Vector3(.05,y,2),new Vector3(0,0,-1),read)
 expect(aim(.84)?.id).toBe(35)
 expect(aim(.62)).toBeUndefined()
})
test('four stair orientations have two distinct elevations',()=>{
 const p=new Player()
 for(let turn=0;turn<4;turn++){
 const read=(x:number,y:number,z:number)=>x||y||z?0:46+turn
 const x=[.5,.1,.5,.9][turn],z=[.1,.5,.9,.5][turn]
 expect(p.hits(read,x,.51,z)).toBe(true)
 expect(p.hits(read,1-x,.51,1-z)).toBe(false)
 }
})
test('placing, opening, walking through and mining one paired door',()=>{
 const p=new Player(),cam=new PerspectiveCamera(),sb=new Sandbox(),bag=fresh('探索')
 const map=new Map<string,number>()
 const read=(x:number,y:number,z:number)=>y<47?3:map.get([x,y,z].join())??0
 const world={read,set:(x:number,y:number,z:number,id:number)=>{map.set([x,y,z].join(),id);return true}} as unknown as World
 p.p.set(.5,47,2.5);p.pitch=-.65;bag[0]={id:36,n:1}
 function interact(place:boolean){
 p.camera(cam,read);sb.place=place;sb.down=!place
 sb.update(2,world,p,cam,bag,'探索',0)
 }
 interact(true)
 expect(read(0,47,0)).toBe(50);expect(read(0,48,0)).toBe(58)
 expect(p.hits(read,.5,47,.1)).toBe(true)
 p.pitch=-.3;interact(true)
 expect(read(0,47,0)).toBe(54);expect(read(0,48,0)).toBe(62)
 expect(p.hits(read,.5,47,.1)).toBe(false)
 p.p.x=.95;interact(false)
 expect(read(0,47,0)).toBe(0);expect(read(0,48,0)).toBe(0)
 expect(sb.drops.snapshot()).toHaveLength(1)
 Object.assign(world,{columns:new Map([['0,0',true]])})
 sb.drops.update(.3,p.p,world,bag)
 expect(bag[0]).toEqual({id:36,n:1})
 sb.dispose()
})