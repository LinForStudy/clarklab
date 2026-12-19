import type { Layers, Edit } from './build'
import { key } from './chunk'
type Task = { x: number; z: number; k: string; mask:number }
type Slot = { worker: Worker; task?: Task; timer?: number }
export class Pool {
  slots: Slot[] = []
  queue: Task[] = []
  failures = new Map<string, number>()
  dirty = new Set<string>()
  constructor(
    public seed: string,
    public changes: (x: number, z: number) => Edit[],
    public done: (x: number, z: number, l: Layers) => void,
    public kind:import('./terrain').WorldKind='大陆',
  ) {
    for (let i = 0; i < Math.min(6, Math.max(2, (navigator.hardwareConcurrency || 4) - 2)); i++)
      this.slots.push(this.create())
  }
  create() {
    const slot: Slot = {
      worker: new Worker(new URL('./column.worker.ts', import.meta.url), { type: 'module' }),
    }
    slot.worker.onmessage = (e) => {
      const job = slot.task
      if (!job) return
      clearTimeout(slot.timer)
      slot.task = undefined
      this.failures.delete(job.k)
      if (this.dirty.delete(job.k)) this.queue.unshift(job)
      else this.done(job.x, job.z, e.data)
      this.pump()
    }
    slot.worker.onerror = (e) => {
      console.error(e.message)
      this.reset(slot, true)
    }
    return slot
  }
  reset(slot: Slot, error = false) {
    const i = this.slots.indexOf(slot)
    if (i < 0) return
    clearTimeout(slot.timer)
    slot.worker.terminate()
    const task = slot.task
    if(task&&!error)this.dirty.delete(task.k)
    if (error && task) {
      const n = (this.failures.get(task.k) || 0) + 1
      this.failures.set(task.k, n)
      console.error('区块生成失败', task.k, n)
      if (n < 3) this.queue.push(task)
    }
    this.slots[i] = this.create()
    this.pump()
  }
  schedule(cx: number, cz: number, r: number, has: (k: string) => boolean) {
    const refresh = this.queue.filter(
      (q) => has(q.k) && Math.max(Math.abs(q.x - cx), Math.abs(q.z - cz)) <= r + 2,
    )
    this.queue = refresh
    const active = new Set<string>()
    for (const s of this.slots)
      if (s.task) {
        if (Math.max(Math.abs(s.task.x - cx), Math.abs(s.task.z - cz)) > r + 2) this.reset(s)
        else active.add(s.task.k)
      }
    for (let x = cx - r; x <= cx + r; x++)
      for (let z = cz - r; z <= cz + r; z++) {
        const k = key(x, z)
        if (!has(k) && !active.has(k) && (this.failures.get(k) || 0) < 3)
          this.queue.push({ x, z, k, mask:255 })
      }
    const dist = (a: Task) => (a.x - cx) ** 2 + (a.z - cz) ** 2
    this.queue.sort((a, b) => dist(a) - dist(b))
    this.pump()
  }
  refresh(x: number, z: number, mask:number) {
    const k = key(x, z)
    const running=this.slots.find(s=>s.task?.k===k)?.task
    if(running){
      running.mask|=mask
      this.dirty.add(k)
      return
    }
    const queued=this.queue.find(q=>q.k===k)
    if(queued)queued.mask|=mask
    else this.queue.unshift({ x, z, k, mask })
    this.pump()
  }
  pump() {
    for (const s of this.slots)
      if (!s.task && this.queue.length) {
        s.task = this.queue.shift()!
        s.timer = window.setTimeout(() => this.reset(s, true), 15000)
        s.worker.postMessage({
          ...s.task,
          seed: this.seed,kind:this.kind,
          edits: this.changes(s.task.x, s.task.z),
        })
      }
  }
  dispose() {
    for (const s of this.slots) {
      clearTimeout(s.timer)
      s.worker.terminate()
    }
    this.slots = []
    this.queue = []
  }
}
