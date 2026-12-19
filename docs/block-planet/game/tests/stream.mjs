import { chromium } from 'playwright'
import { createServer } from 'vite'
import assert from 'node:assert/strict'
const server = await createServer({ server: { host: '127.0.0.1', port: 4281, strictPort: true } })
await server.listen()
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const page = await browser.newPage()
  page.on('console', (m) => {
    if (m.type() === 'error') console.error(m.text())
  })
  await page.goto('http://127.0.0.1:4281/src/player.ts')
  const result = await page.evaluate(async () => {
    const { World } = await import('/src/world.ts')
    const world = new World('晨风')
    const visit = async (x, z) => {
      world.update(x, z)
      const start = performance.now()
      while (world.pool.queue.length || world.pool.slots.some((s) => s.task)) {
        if (performance.now() - start > 30000) throw Error('worker timeout')
        await new Promise((r) => setTimeout(r, 20))
      }
      if (world.columns.size > 225) throw Error('cache overflow')
      return [...world.columns.values()].filter((c) => c.group.visible).length
    }
    const digest = () =>
      world.columns
        .get('0,0')
        .layers.map((l) => l.data.reduce((a, b) => (Math.imul(a, 31) + b) | 0, 0))
    const count = await visit(0, 0)
    const base=world.columns.get('0,0').layers[0].data
    world.set(0,47,0,54)
    world.set(0,48,0,62)
    world.set(0, 45, 0, 0)
    world.set(0, 45, 0, 19)
    await visit(0, 0)
    if (world.read(0, 45, 0) !== 19) throw Error('lost dirty edit')
    if(world.columns.get('0,0').layers[0].data!==base)throw Error('untouched layer was rebuilt')
    if(world.read(0,47,0)!==54||world.read(0,48,0)!==62)throw Error('door split')
    const before = digest()
    await visit(-17, 16)
    const far = await visit(-160, 48),
      evicted = !world.columns.has('0,0')
    const back = await visit(0, 0),
      same = JSON.stringify(before) === JSON.stringify(digest())
    const failed = world.pool.failures.size
    world.dispose()
    return { count, far, evicted, back, same, failed, remaining: world.pool.slots.length }
  })
  console.log(result)
  assert.deepEqual(result, {
    count: 121,
    far: 121,
    evicted: true,
    back: 121,
    same: true,
    failed: 0,
    remaining: 0,
  })
} finally {
  await browser.close()
  await server.close()
}
