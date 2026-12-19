import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'

const server = await preview({preview:{host:'127.0.0.1',port:4290,strictPort:true}})
const browser = await chromium.launch({channel:'chromium',args:['--enable-gpu','--use-angle=d3d11']})
try {
  const p = await browser.newPage({viewport:{width:1280,height:720}})
  const cdp = await p.context().newCDPSession(p)
  const errors = []
  p.on('pageerror', e=>errors.push(e.message))
  const click = name=>p.getByRole('button',{name}).click()
  const closed = new Set()
  p.on('worker', worker=>worker.on('close',()=>closed.add(worker)))
  await p.goto('http://127.0.0.1:4290')
  await p.getByRole('button',{name:'创建新世界'}).waitFor()
  const poolSize = p.workers().length
  assert.ok(poolSize>=2 && poolSize<=6)
  const samples = []
  for(let i=0;i<6;i++){
    const old = p.workers()
    if(i===0){
      await click('创建新世界')
      await p.locator('input').last().fill('晨风')
      await click('进入世界')
    }else await click(/继续 ·/)
    await p.getByText(/第一人称/).waitFor()
    await p.keyboard.press('F3')
    await p.waitForFunction(()=>document.querySelector('pre')?.textContent.includes('Pending 0 '))
    assert.equal(p.workers().length,poolSize)
    assert.ok(old.every(w=>closed.has(w)))
    await cdp.send('HeapProfiler.collectGarbage')
    const usage = await cdp.send('Runtime.getHeapUsage')
    samples.push([usage.usedSize,usage.backingStorageSize].map(v=>Math.round(v/1048576)))
    await p.keyboard.press('Escape')
    await click('保存并返回主菜单')
    await p.getByRole('button',{name:'创建新世界'}).waitFor()
  }
  const finalWorkers=p.workers()
  await p.goto('about:blank')
  await p.waitForTimeout(500)
  assert.ok(finalWorkers.every(w=>closed.has(w)))
  assert.deepEqual(errors,[])
  console.log({poolSize,closed:closed.size,heapAndBuffersMiB:samples})
} finally {
  await browser.close()
  await server.close()
}