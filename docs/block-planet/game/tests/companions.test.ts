import {test,expect} from 'vitest'
import {Vector3} from 'three'
import {Animals} from '../src/animals'
import {openChest,moveStack} from '../src/containers'
import {fresh} from '../src/inventory'
import type {World} from '../src/world'

test('treasure cannot be collected twice and a full bag never destroys items',()=>{
 const chests:import('../src/containers').Chest[]=[]
 const items=openChest(chests,'-1,46,0',true)
 const bag=fresh('探索')
 expect(moveStack(items[0],bag)).toBe(true)
 expect(openChest(chests,'-1,46,0',true)[0].n).toBe(0)
 bag.fill({id:3,n:64})
 expect(moveStack(items[1],bag)).toBe(false)
 expect(items[1]).toEqual({id:34,n:4})
 expect(openChest(chests,'1,46,0',false).every(s=>!s.n)).toBe(true)
})
test('feed, stay, release from cache, return without duplicate or extra cost',()=>{
 const animals=new Animals('test')
 const p=new Vector3(.5,46,.5)
 const w={columns:new Map([['0,0',true]]),read:(_:number,y:number)=>y<46?3:0} as unknown as World
 animals.animals.set('0,0',{x:3,y:46,z:.5,type:1,state:'IDLE',next:0,angle:0,phase:0})
 const held={id:1,n:1}
 expect(animals.care(w,p,held,false)).toContain('成为伙伴')
 expect(held.n).toBe(0)
 animals.update(.1,w,p,false,false)
 expect(animals.friends.get('0,0')!.x).toBeLessThan(3)
 expect(animals.care(w,p,held,false)).toContain('留在原地')
 animals.spawn(w,new Vector3(200,46,0));expect(animals.animals.size).toBe(0)
 animals.spawn(w,p);expect(animals.animals.size).toBe(1)
 expect(animals.friends.get('0,0')!.follow).toBe(false)
 animals.dispose()
})