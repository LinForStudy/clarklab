import { terrain } from './terrain'
import { build } from './build'
let seed: string, gen: ReturnType<typeof terrain>
self.onmessage = ({ data }) => {
  if (seed !== data.seed) {
    seed = data.seed
    gen = terrain(seed,data.kind)
  }
  const layers = build(gen, data.x, data.z, data.edits,data.mask)
  const transfer: Transferable[] = []
  for (const layer of layers) {
    if(!layer)continue
    transfer.push(layer.data.buffer)
    for (const b of layer.batches) for (const attr of Object.values(b)) transfer.push(attr.buffer)
  }
  self.postMessage(layers, { transfer })
}
