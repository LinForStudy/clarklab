import { readRoute } from './navigation'
import type { Runtime } from './runtime'
import { blocks,inventoryId } from './blocks'
import { label } from './inventory'
export function snapshot(game: Runtime, id: string, name: string) {
  const a = game.player
  return {
    version: 3,
    ...(game.ui.route.target !== 'auto' || game.ui.route.flag ? { route: readRoute(game.ui.route) } : {}),
    kind:game.world.kind,
    chests:game.ui.chests.map(c=>({address:c.address,items:c.items.map(s=>({...s}))})),
    friends:Array.from(game.life.friends.values(),f=>({...f})),
    drops:game.sandbox.drops.snapshot(),
    id,
    name,
    updated: Date.now(),
    seed: game.world.seed,
    mode: game.ui.mode,
    bag: game.ui.bag.map((s) => ({ ...s })),
    slot: game.ui.slot,
    flying: a.flying,
    position: a.p.toArray(),
    yaw: a.yaw,
    pitch: a.pitch,
    third: a.third,
    seconds: game.climate.seconds,
    weather: game.climate.weather,
    edits: Array.from(game.world.edits.values()),
    visited: [...game.ui.visited],
    beacons: [...game.ui.beacons],
    energy: game.ui.energy,
  }
}
export type Save = ReturnType<typeof snapshot>
export function restore(game: Runtime, s: Save) {
  game.start(s.seed, s.mode,s.kind)
  game.ui.chests=s.chests.map(c=>({address:c.address,items:c.items.map(v=>({...v}))}))
  for(const f of s.friends)game.life.friends.set(f.home,{...f})
  for(const drop of s.drops)game.sandbox.drops.add({...drop})
  game.ui.bag = s.bag.map((v) => ({ ...v }))
  game.ui.slot = s.slot
  game.ui.visited = s.visited.slice()
  game.ui.beacons = s.beacons.slice()
  game.ui.energy = s.energy
  game.ui.route = readRoute(s.route)
  game.player.flying = s.mode === '创造' && s.flying === true
  game.player.p.fromArray(s.position)
  game.player.yaw = s.yaw
  game.player.pitch = s.pitch
  game.player.third = s.third
  game.climate.seconds = s.seconds
  game.climate.weather = s.weather
  for (const e of s.edits) game.world.record([...e])
}
const int = (n: number, min: number, max: number) => Number.isInteger(n) && n >= min && n <= max
export function validate(s: Save) {
  if(s?.version===1)s={...s,version:2,drops:[]}
  if(s?.version===2)s={...s,version:3,chests:[],friends:[],kind:'大陆'}
  if (s?.version !== 3) throw Error('存档版本不兼容')
  readRoute(s.route)
  const stack=(v:{id:number,n:number})=>v&&int(v.id,0,67)&&inventoryId(v.id)&&(v.id===0?v.n===0:!!label(v.id)&&int(v.n,1,64))
  if(!Array.isArray(s.chests)||!s.chests.every(c=>c&&/^-?\d+,\d+,-?\d+$/.test(c.address)&&Array.isArray(c.items)&&c.items.length===18&&c.items.every(stack))||
    new Set(s.chests.map(c=>c.address)).size!==s.chests.length||
    !Array.isArray(s.friends)||!s.friends.every(f=>f&&/^-?\d+,-?\d+$/.test(f.home)&&int(f.type,0,7)&&
    [f.x,f.y,f.z].every(n=>Number.isFinite(n)&&Math.abs(n)<1e8)&&int(f.y,0,128)&&typeof f.follow==='boolean')||
    new Set(s.friends.map(f=>f.home)).size!==s.friends.length)throw Error('伙伴或木箱数据损坏')
  const text = (v: unknown) => typeof v === 'string' && v.length > 0 && v.length <= 80
  if (
    !Array.isArray(s.drops) || !s.drops.every(d=>d&&[d.x,d.y,d.z,d.delay].every(Number.isFinite)&&d.delay>=0&&d.delay<=2&&Math.abs(d.x)<1e8&&Math.abs(d.z)<1e8&&d.y>=0&&d.y<260&&int(d.id,1,67)&&inventoryId(d.id)) ||
    !['大陆','群岛','高原'].includes(s.kind)||
    !text(s.id) ||
    !text(s.name) ||
    !text(s.seed) ||
    !['创造', '探索', '和平生存'].includes(s.mode) ||
    !Array.isArray(s.position) ||
    s.position.length !== 3 ||
    !s.position.every((n) => Number.isFinite(n) && Math.abs(n) < 1e8) ||
    s.position[1] < 0 ||
    s.position[1] > 256 ||
    ![s.yaw, s.pitch, s.seconds, s.energy, s.updated].every(Number.isFinite) ||
    typeof s.third !== 'boolean' ||
    !text(s.weather) ||
    !int(s.slot, 0, 8) ||
    !Array.isArray(s.bag) ||
    s.bag.length !== 36 ||
    !s.bag.every(
      (v) => int(v.id, 0, 67) && inventoryId(v.id) && (v.id === 0 ? v.n === 0 : label(v.id) && int(v.n, 1, 64)),
    ) ||
    !Array.isArray(s.edits) ||
    !s.edits.every(
      (e) =>
        Array.isArray(e) &&
        e.length === 4 &&
        int(e[0], -1e8, 1e8) &&
        int(e[1], 0, 127) &&
        int(e[2], -1e8, 1e8) &&
        int(e[3], 0, 67) &&
        blocks[e[3]],
    ) ||
    ![s.visited, s.beacons].every((a) => Array.isArray(a) && a.every(text))
  )
    throw Error('存档内容损坏')
  return s
}
let db: Promise<IDBDatabase> | undefined
async function request<T>(fn: (store: IDBObjectStore) => IDBRequest<T>, write = false) {
  db ??= new Promise((resolve, reject) => {
    const r = indexedDB.open('block-planet', 1)
    r.onupgradeneeded = () => r.result.createObjectStore('worlds', { keyPath: 'id' })
    r.onerror = () => reject(r.error)
    r.onsuccess = () => resolve(r.result)
  })
  const conn = await db
  return new Promise<T>((resolve, reject) => {
    const tx = conn.transaction('worlds', write ? 'readwrite' : 'readonly')
    const r = fn(tx.objectStore('worlds'))
    tx.oncomplete = () => resolve(r.result)
    tx.onabort = () => reject(tx.error)
    tx.onerror = () => reject(tx.error)
  })
}
export const put = (s: Save) => request((store) => store.put(validate(s)), true)
export const remove = (id: string) => request((store) => store.delete(id), true)
export async function list() {
  const results: Save[] = await request((store) => store.getAll())
  return results.sort((a, b) => b.updated - a.updated)
}
export async function download(s: Save) {
  const a = document.createElement('a')
  let file=new Blob([JSON.stringify(s)], {type:'application/json'})
  const compress=typeof CompressionStream!=='undefined'
  if(compress)file=await new Response(file.stream().pipeThrough(new CompressionStream('gzip'))).blob()
  a.href=URL.createObjectURL(file)
  a.download=s.name+(compress?'.planet.json.gz':'.planet.json')
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
export async function importSave(file: File) {
  if (file.size > 32 * 1024 * 1024) throw Error('文件超过 32 MB')
  const head=new Uint8Array(await file.slice(0,2).arrayBuffer())
  let stream=file.stream()
  if(head[0]===31&&head[1]===139)stream=stream.pipeThrough(new DecompressionStream('gzip'))
  const reader=stream.getReader()
  const decoder=new TextDecoder('utf-8',{fatal:true})
  let size=0,text=''
  while(true){
    const {value,done}=await reader.read()
    if(done)break
    size+=value.byteLength
    if(size>32*1024*1024){await reader.cancel();throw Error('解压后超过 32 MB')}
    text+=decoder.decode(value,{stream:true})
  }
  const s = validate(JSON.parse(text+decoder.decode()))
  await put({ ...s, id: crypto.randomUUID(), updated: Date.now() })
}
