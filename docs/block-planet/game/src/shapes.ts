// Local boxes shared by the worker, DDA picking and capsule collision.
// Coordinates are authored in sixteenths. The final entry selects an atlas tile.
export type Part = [number,number,number,number,number,number,number]
function box(x:number,y:number,z:number,X:number,Y:number,Z:number,tile:number):Part {
  return [x/16,y/16,z/16,X/16,Y/16,Z/16,tile]
}
function rotate(parts:Part[],turns:number){
  return parts.map(part=>{
    let [x,y,z,X,Y,Z,id]=part
    for(let i=0;i<turns;i++) [x,z,X,Z]=[z,1-X,Z,1-x]
    return [x,y,z,X,Y,Z,id] as Part
  })
}
export const parts:Record<number,Part[]> = {
  26:[box(1,0,1,15,9,15,26),box(1,9,1,15,10,15,9),box(1,10,1,15,13,15,18),box(7,7,15,9,11,16,14)],
  28:[box(3,0,3,13,2,13,9),box(4,2,4,12,11,12,28),box(3,11,3,13,13,13,9),box(7,13,6,9,16,10,13)],
  34:[box(7,0,7,9,9,9,5),box(6,9,6,10,12,10,34),box(7,12,7,9,14,9,32)],
  35:[box(6,0,6,10,16,10,5)],
  36:[box(0,0,0,16,16,3,36)],
  37:[box(0,0,0,16,8,16,18)],
  66:[box(0,12,0,16,15,16,18)],
  67:[box(2,7,2,14,9,14,18),box(2,9,2,14,16,4,5)]
}
for(const n of [66,67])for(const x of [2,12])for(const z of [2,12])
  parts[n].push(box(x,0,z,x+2,n===66?12:7,z+2,5))
for(let r=0;r<4;r++){
  parts[46+r]=rotate([box(0,0,0,16,8,16,18),box(0,8,0,16,16,8,18)],r)
  for(let open=0;open<2;open++){
    const id=50+r+4*open
    const turn=(r+3*open)%4
    parts[id]=rotate([box(0,0,0,16,16,2,36),box(12,12,2,14,14,4,14)],turn)
    parts[id+8]=rotate([box(0,0,0,16,4,2,36),box(0,4,0,3,13,2,36),
      box(13,4,0,16,13,2,36),box(0,13,0,16,16,2,36),box(3,4,0,13,13,2,11)],turn)
  }
}
const fences=Array.from({length:16},(_,mask)=>{
  const shape=parts[35].slice()
  for(let r=0;r<4;r++)if(mask&(1<<r))
    for(const y of [5,12])shape.push(...rotate([box(7,y,0,9,y+3,6,35)],r))
  return shape
})
export function fence(n:number,w:number,s:number,e:number){
  const link=(id:number)=>id!==0&&id!==4&&id!==34
  return fences[+link(n)+2*+link(w)+4*+link(s)+8*+link(e)]
}
export const isDoor=(id:number)=>id>=50&&id<=65
export const facing=(yaw:number)=>((Math.round(yaw/(Math.PI/2))%4)+4)%4
export function geometryAt(id:number,x:number,y:number,z:number,read:(x:number,y:number,z:number)=>number){
  return id===35?fence(read(x,y,z-1),read(x-1,y,z),read(x,y,z+1),read(x+1,y,z)):parts[id]
}