import { blocks } from './blocks'
import {parts,fence,type Part} from './shapes'
import { offset } from './chunk'
function batch() {
  return {
    position: [] as number[],
    normal: [] as number[],
    uv: [] as number[],
    color: [] as number[],
    tile: [] as number[],
    index: [] as number[],
  }
}
function pack(b: ReturnType<typeof batch>) {
  return {
    position: new Float32Array(b.position),
    normal: new Float32Array(b.normal),
    color: new Float32Array(b.color),
    uv: new Float32Array(b.uv),
    tile: new Float32Array(b.tile),
    index: new Uint32Array(b.index),
  }
}
function addPart(b:ReturnType<typeof batch>,origin:number[],box:Part){
  for(let axis=0;axis<3;axis++)for(const sign of [-1,1]){
    const u=(axis+1)%3,v=(axis+2)%3,base=b.tile.length
    for(let k=0;k<4;k++){
      const p=[0,0,0]
      p[axis]=box[axis+(sign===1?3:0)]
      p[u]=box[u+(k===1||k===2?3:0)]
      p[v]=box[v+(k>=2?3:0)]
      for(let i=0;i<3;i++){
        b.position.push(p[i]+origin[i])
        b.normal.push(i===axis?sign:0)
      }
      if(axis===0)b.uv.push(p[v],p[u])
      else b.uv.push(p[u],p[v])
      b.color.push(1,1,1)
      b.tile.push(box[6])
    }
    for(const k of sign>0?[0,1,2,0,2,3]:[0,2,1,0,3,2])b.index.push(base+k)
  }
}
export function mesh(a: Uint16Array) {
  const result = [batch(), batch()],
    mask = new Int32Array(256),
    stride = [1, 324, 18],
    p = [0, 0, 0]
  const occ = (n: number) => +!blocks[a[n]].transparent
  for (let d = 0; d < 3; d++)
    for (const sign of [-1, 1]) {
      const u = (d + 1) % 3,
        v = (d + 2) % 3,
        U = stride[u],
        V = stride[v],
        D = stride[d] * sign
      for (let s = 0; s < 16; s++) {
        const start = offset(0, 0, 0) + s * stride[d]
        for (let j = 0; j < 16; j++)
          for (let i = 0; i < 16; i++) {
            const n = start + i * U + j * V,
              id = a[n],
              adj = a[n + D]
            if (!id) continue
            if(parts[id]){
              // The first sweep emits all faces of compound models, once per cell.
              if(d===0&&sign===-1){
                const shape=id===35?fence(a[n-18],a[n-1],a[n+18],a[n+1]):parts[id]
                for(const box of shape)addPart(result[0],[s,i,j],box)
              }
              continue
            }
            if (adj === id || !blocks[adj].transparent) continue
            // Four 2-bit corner shadows form part of the merge key.
            let bits = 0
            for (let k = 0; k < 4; k++) {
              const x = k === 0 || k === 3 ? -U : U,
                y = k < 2 ? -V : V
              const l = occ(n + D + x),
                r = occ(n + D + y)
              bits |= (l && r ? 3 : l + r + occ(n + D + x + y)) << (2 * k)
            }
            mask[i + j * 16] = id | (bits << 8)
          }
        for (let n = 0; n < 256; n++) {
          const code = mask[n]
          if (!code) continue
          const i = n % 16,
            j = n >> 4,
            id = code & 255
          let w = 1,
            h = 1
          while (i + w < 16 && mask[n + w] === code) w++
          outer: while (j + h < 16) {
            for (let x = 0; x < w; x++) if (mask[n + x + h * 16] !== code) break outer
            h++
          }
          for (let y = 0; y < h; y++) mask.fill(0, n + y * 16, n + y * 16 + w)
          const b = result[+blocks[id].liquid],
            base = b.tile.length
          for (let k = 0; k < 4; k++) {
            const x = k === 1 || k === 2 ? w : 0,
              y = k >= 2 ? h : 0
            p[d] = s + (sign > 0 ? 1 : 0)
            p[u] = i + x
            p[v] = j + y
            b.position.push(...p)
            b.normal.push(d === 0 ? sign : 0, d === 1 ? sign : 0, d === 2 ? sign : 0)
            if (d === 0) b.uv.push(y, x)
            else b.uv.push(x, y)
            b.tile.push(id === 1 && d !== 1 ? 33 : id === 1 && sign < 0 ? 2 : id)
            const c = 1 - ((code >> (8 + 2 * k)) & 3) * 0.13
            b.color.push(c, c, c)
          }
          for (const k of sign > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) b.index.push(base + k)
        }
      }
    }
  return result.map(pack)
}
