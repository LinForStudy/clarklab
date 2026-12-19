export const chunk = (n: number) => Math.floor(n / 16)
export const local = (n: number) => Math.floor(n) & 15
export const index = (x: number, y: number, z: number) => local(x) + 16 * local(z) + 256 * local(y)
export const key = (x: number, z: number) => x + ',' + z
export function dirtyNeighbors(x: number, y: number, z: number) {
  const p = [x, y, z],
    base = p.map(chunk),
    out = [base]
  p.forEach((n, i) => {
    if (local(n) === 0 || local(n) === 15) {
      const q = base.slice()
      q[i] += local(n) ? 1 : -1
      if (q[1] >= 0 && q[1] < 8) out.push(q)
    }
  })
  return out
}
export const offset = (x: number, y: number, z: number) => x + 1 + 18 * (z + 1) + 324 * (y + 1)
export function volume(read: (x: number, y: number, z: number) => number) {
  const padded = new Uint16Array(18 ** 3),
    data = new Uint16Array(4096)
  for (let y = -1; y <= 16; y++)
    for (let z = -1; z <= 16; z++)
      for (let x = -1; x <= 16; x++) {
        const id = read(x, y, z)
        padded[offset(x, y, z)] = id
        if ((x | y | z) >>> 4 === 0) data[index(x, y, z)] = id
      }
  return { padded, data }
}
