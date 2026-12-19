import { chromium } from 'playwright'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const server = await preview({preview:{host:'127.0.0.1',port:4289,strictPort:true}})
const browser = await chromium.launch({channel:'chromium',args:['--enable-gpu','--use-angle=d3d11']})
try {
  const p = await browser.newPage({viewport:{width:1920,height:1080}})
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  const click = name => p.getByRole('button',{name}).click()
  if (process.env.TEST_AUTO) await p.addInitScript(()=>{
    const raf = window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame = fn => window.limitFrames
      ? setTimeout(()=>raf(fn),40) : raf(fn)
  })
  await p.goto('http://127.0.0.1:4289')
  await click('创建新世界')
  await p.locator('input').last().fill('晨风')
  await click('进入世界')
  await p.getByText(/第一人称/).waitFor()
  await p.keyboard.press('F3')
  await p.waitForFunction(()=>document.querySelector('pre')?.textContent.includes('Pending 0 '))
  if (process.env.TEST_AUTO) {
    await p.keyboard.press('Escape')
    await click('设置')
    await p.getByLabel('渲染画质').selectOption('0')
    await click('应用并返回')
    await click('继续游戏')
    await p.evaluate(()=>{window.limitFrames=true})
    for (const width of [1440,960]) {
      await p.waitForFunction(w=>document.querySelector('body > canvas').width===w,width,{timeout:12000})
      assert.equal(await p.locator('body > canvas').evaluate(c=>c.clientWidth),1920)
    }
    await p.evaluate(()=>{window.limitFrames=false})
    console.log('controlled load: 100% -> 75% -> 50%, layout unchanged')
  }
  for (const [quality,shadows] of (process.env.TEST_AUTO ? [[1,true]] : [[1,true],[1,false],[0.5,false],[0.5,true],[1,true]])) {
    await p.keyboard.press('Escape')
    await click('设置')
    await p.locator('.prefs select').selectOption(String(quality))
    await p.getByLabel('动态阴影').setChecked(shadows)
    await click('应用并返回')
    await click('继续游戏')
    await p.waitForTimeout(1400)
    assert.equal(await p.locator('body > canvas').evaluate(c=>c.width),1920*quality)
    const result = await p.evaluate(async()=>{
      const frames=[]
      const start=performance.now()
      let last=start
      while(last-start<5000){
        await new Promise(requestAnimationFrame)
        const now=performance.now()
        frames.push(now-last)
        last=now
      }
      frames.sort((a,b)=>a-b)
      return {fps:Math.round(10000*frames.length/(last-start))/10,p95:frames[Math.floor(frames.length*.95)]}
    })
    console.log({quality,shadows,...result})
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  await server.close()
}