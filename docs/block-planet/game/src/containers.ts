import {give,type Stack} from './inventory'

export type Chest={address:string,items:Stack[]}
export function openChest(chests:Chest[],address:string,treasure:boolean){
  let chest=chests.find(c=>c.address===address)
  if(!chest){
    const items=Array.from({length:18},()=>({id:0,n:0}))
    if(treasure){
      give(items,16,1)
      give(items,34,4)
      give(items,13,3)
    }
    chests.push({address,items})
    chest=chests[chests.length-1]
  }
  return chest.items
}
export function moveStack(item:Stack,destination:Stack[]){
  if(!item.id||!give(destination,item.id,item.n))return false
  item.id=0
  item.n=0
  return true
}