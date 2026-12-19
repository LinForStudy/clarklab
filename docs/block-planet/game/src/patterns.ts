import {recipes,type Recipe} from './inventory'

// A pattern is a preview only. The recipe transaction remains the only inventory writer.
const patterns:Record<number,string[]>={
  18:['a'],40:['a','a'],27:['aa','aa'],
  41:['aaa',' b ',' b '],42:['aaa',' b ',' b '],43:['aaa',' b ',' b '],
  44:['aa','ab',' b'],45:['a ','bb'],26:['aaa','a a','aaa'],
  34:['a','b'],11:['aa','ab'],19:['aa','aa'],35:['bab','bab'],
  36:['aa','aa','aa'],28:['bab'],
  25:['ab','aa'],37:['aa','a '],46:['a  ','aa ','aaa'],
  66:['aaa','b b','b b'],67:['a  ','ab ','b b']
}
function normalized(rows:string[]){
  const occupied=rows.filter(row=>row.trim())
  if(!occupied.length)return ''
  const left=Math.min(...occupied.map(s=>s.search(/\S/)))
  const right=Math.max(...occupied.map(s=>s.trimEnd().length))
  const trim=rows.slice(rows.indexOf(occupied[0]),rows.lastIndexOf(occupied.at(-1)!)+1)
  return trim.map(row=>row.slice(left,right)).join('/')
}
export function layout(r:Recipe,size:number){
  const ids=Array(size*size).fill(0) as number[]
  const rows=patterns[r.id]
  if(rows.length>size||rows[0].length>size||r.bench&&size<3)return ids
  rows.forEach((row,y)=>[...row].forEach((c,x)=>{
    if(c!==' ')ids[y*size+x]=r.cost[c==='a'?0:1][0]
  }))
  return ids
}
function signature(ids:number[],size:number){
  const rows=[]
  for(let y=0;y<size;y++)rows.push(ids.slice(y*size,y*size+size).map(n=>n?String.fromCharCode(n+64):' ').join(''))
  return normalized(rows)
}
export function resolveRecipe(ids:number[],size:number){
  const key=signature(ids,size)
  if(!key)return
  return recipes.find(r=>signature(layout(r,size),size)===key)
}