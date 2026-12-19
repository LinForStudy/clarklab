import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'
const server = await preview({ preview: { host: '127.0.0.1', port: 4278, strictPort: true } })
const browser = await chromium.launch(
  process.env.HARDWARE
    ? { channel: 'chromium', args: ['--enable-gpu', '--use-angle=d3d11'] }
    : { args: ['--enable-unsafe-swiftshader'] },
)
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } })
  console.log(
    await p.evaluate(() => {
      const gl = document.createElement('canvas').getContext('webgl2')
      return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)
    }),
  )
  p.on('response', (r) => {
    if (r.status() >= 400) console.error(r.status(), r.url())
  })
  const errors = []
  p.on('pageerror', (e) => {
    console.log(e)
    errors.push(e.message)
  })
  p.on('console', (m) => {
    if (m.type() === 'error') {
      console.log(m.text())
      errors.push(m.text())
    }
  })
  await p.goto('http://127.0.0.1:4278')
  const click = (t) => p.getByRole('button', { name: t }).click()
  const press = (k) => p.keyboard.press(k)
  const move = async (k) => {
    await p.keyboard.down(k)
    await p.waitForTimeout(720)
    await p.keyboard.up(k)
    await p.waitForTimeout(650)
  }
  await p.waitForTimeout(2200)
  assert(
    await p
      .locator('h1')
      .evaluate(
        (el) =>
          el.clientHeight <= parseFloat(getComputedStyle(el).lineHeight) + 1 &&
          el.scrollWidth <= el.clientWidth,
      ),
  )
  await p.screenshot({ path: 'menu.png' })
  await click('创建新世界')
  await p.locator('input').last().fill('晨风')
  await click('进入世界')
  await p.getByText(/第一人称/).waitFor()
  await press('F3')
  await p.waitForTimeout(2500)
  const coords = async () =>
    (await p.locator('section b').first().innerText()).match(/-?\d+\.\d+/g).map(Number)
  await p.waitForFunction(() => document.querySelector('pre')?.textContent.includes('Pending 0 '))
  console.log(
    '1080p frames',
    await p.evaluate(async () => {
      const start = performance.now(),
        frames = []
      let last = start
      while (performance.now() - start < 8000) {
        await new Promise(requestAnimationFrame)
        const now = performance.now()
        frames.push(now - last)
        last = now
      }
      frames.sort((a, b) => a - b)
      return {
        fps: (frames.length * 1000) / (last - start),
        p95ms: frames[Math.floor(frames.length * 0.95)],
        count: frames.length,
      }
    }),
  )
  await press('m')
  await p.locator('.atlas canvas').waitFor()
  await press('m')
  await press('e')
  await p.locator('.bag').waitFor()
  await p.getByRole('button', { name: '石砖', exact: true }).click()
  await press('e')
  await p.locator('section').waitFor()
  await p.mouse.move(960, 740)
  await p.waitForTimeout(700)
  const target = p.locator('.target')
  console.log('aim', await target.innerText())
  await p.mouse.down()
  await p.waitForTimeout(550)
  await p.mouse.up()
  console.log('dug', await target.innerText())
  await p.mouse.down({ button: 'right' })
  await p.mouse.up({ button: 'right' })
  await p.waitForTimeout(800)
  console.log('built', await target.innerText())
  assert.equal(await target.innerText(), '石砖')
  await press('Escape')
  await click('保存世界')
  await p.getByText('世界已保存').waitFor()
  await p.reload()
  await click('继续 · 风铃谷')
  await p.waitForFunction(() => document.querySelector('.target')?.textContent === '石砖')
  console.log('stone restored')
  await press('F3')
  await p.locator('pre').waitFor()
  const start = await coords()
  await move('w')
  const first = await coords()
  console.log(start, first)
  assert(first[2] < start[2])
  await press('v')
  await p.getByText(/第三人称/).waitFor()
  await move('d')
  const third = await coords()
  console.log(third, await p.locator('pre').innerText())
  assert(third[0] > first[0])
  await p.screenshot({ path: 'world.png' })
  await press('Escape')
  await click('继续游戏')
  await p.locator('section').waitFor()
  await press('Escape')
  await click('保存并返回主菜单')
  await click('创建新世界')
  await p.locator('input').first().fill('二号谷')
  await p.locator('select[aria-label="游戏模式"]').selectOption({ label: '探索' })
  await click('进入世界')
  await p.getByText(/第一人称/).waitFor()
  await press('e')
  await p.locator('.recipes button').first().click()
  await p.getByText(/还缺/).waitFor()
  await press('Escape')
  await press('Escape')
  await click('保存并返回主菜单')
  await click('世界管理')
  assert.equal(await p.locator('.worlds div').count(), 2)
  const pending = p.waitForEvent('download')
  await p.getByRole('button', { name: '导出' }).last().click()
  const file = await pending
  await p
    .locator('input[type=file]')
    .setInputFiles({
      name: 'copy.json',
      mimeType: 'application/json',
      buffer: await (await file.createReadStream()).toArray().then((a) => Buffer.concat(a)),
    })
  await p.getByText('已导入为新世界').waitFor()
  await p.waitForFunction(() => document.querySelectorAll('.worlds div').length === 3)
  p.once('dialog', (d) => d.accept())
  await p.getByRole('button', { name: '删除' }).first().click()
  await p.waitForFunction(() => document.querySelectorAll('.worlds div').length === 2)
  console.log('two worlds, export, import and delete passed')
  await click('返回')
  await click('设置')
  await p.getByLabel(/第三人称距离/).press('End')
  await p.locator('.prefs select').selectOption({ label: '均衡画质' })
  await click('应用并返回')
  await click('创建新世界')
  await p.locator('select[aria-label="游戏模式"]').selectOption({ label: '和平生存' })
  await click('进入世界')
  await p.getByText(/第一人称/).waitFor()
  await p.keyboard.down('Shift')
  await p.keyboard.down('w')
  await p.waitForTimeout(1000)
  await p.keyboard.up('w')
  await p.keyboard.up('Shift')
  assert(!(await p.locator('.quest').innerText()).includes('体力 100'))
  assert.equal(await p.locator('body > canvas').evaluate((c) => c.width), 1440)
  await press('Escape')
  await click('保存并返回主菜单')
  await click('设置')
  assert.equal(await p.getByLabel(/第三人称距离/).inputValue(), '7')
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('planet.config')).cameraDistance), 7)
  await p.locator('.prefs select').selectOption({ label: '原始分辨率' })
  await click('应用并返回')
  console.log('explore, peaceful, map, settings passed')
  if (process.env.HARDWARE) {
    await click('创建新世界')
    await p.locator('input').last().fill('晨风')
    await p.locator('select[aria-label="游戏模式"]').selectOption({ label: '创造' })
    await click('进入世界')
    await p.getByText(/第一人称/).waitFor()
    await press('F3')
    await press('f')
    await p.keyboard.down('Space')
    await p.waitForTimeout(4400)
    await p.keyboard.up('Space')
    const from = await coords()
    await p.keyboard.down('w')
    const moving = await p.evaluate(async () => {
      const start = performance.now(),
        frames = [],
        samples = []
      let last = start,
        next = start
      while (performance.now() - start < 16000) {
        await new Promise(requestAnimationFrame)
        const now = performance.now()
        frames.push(now - last)
        last = now
        if (now > next) {
          samples.push(
            document
              .querySelector('pre')
              .textContent.split('\n')
              .filter((_, i) => i === 1 || i === 3),
          )
          next += 4000
        }
      }
      frames.sort((a, b) => a - b)
      return {
        fps: (frames.length * 1000) / (last - start),
        p95ms: frames[Math.floor(frames.length * 0.95)],
        samples,
      }
    })
    await p.keyboard.up('w')
    await p.waitForTimeout(900)
    const to = await coords()
    console.log('flight', from, to, moving, await p.locator('pre').innerText())
    assert(from[2] - to[2] > 130)
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  server.httpServer.close()
}
