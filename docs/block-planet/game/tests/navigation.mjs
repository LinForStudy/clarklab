import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { join } from 'node:path'

const server = await preview({ preview: { host: '127.0.0.1', port: 4287, strictPort: true } })
const browser = await chromium.launch(
  process.env.HARDWARE
    ? { channel: 'chromium', args: ['--enable-gpu', '--use-angle=d3d11'] }
    : { args: ['--enable-unsafe-swiftshader'] },
)
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  p.setDefaultTimeout(20000)
  p.on('pageerror', (e) => errors.push(e.message))
  const click = (name) => p.getByRole('button', { name }).click()
  const press = (key) => p.keyboard.press(key)
  const hud = p.locator('.bearing')
  const map = p.locator('.atlas')
  const waitFor = (text) => hud.filter({ hasText: text }).waitFor()
  const choose = async (name) => {
    await press('m')
    await map.waitFor()
    await p.locator('.site').filter({ hasText: name }).click()
    await press('m')
    await waitFor(name + '信标')
  }
  const start = async () => {
    await click('创建新世界')
    await p.locator('input').last().fill('晨风')
    await click('进入世界')
    await hud.waitFor()
  }
  await p.goto('http://127.0.0.1:4287')
  await start()
  await press('m')
  await map.waitFor()
  assert.equal(await p.locator('.site').count(), 5)
  assert.equal(await p.locator('.marker').count(), 6)
  for (const height of [720, 768, 1080]) {
    await p.setViewportSize({ width: Math.round((height * 16) / 9), height })
    assert(
      await map.evaluate(
        (e) => e.scrollHeight <= e.clientHeight + 1 && e.scrollWidth <= e.clientWidth + 1,
      ),
      'map overflow at ' + height,
    )
    if (process.env.MAP_SHOTS)
      await p.screenshot({ path: join(process.env.MAP_SHOTS, 'atlas' + height + '.png') })
  }
  await click('周边 256 格')
  assert.equal(await p.locator('.marker[title=沼泽信标]').count(), 0)
  await p.locator('.sheet canvas').click({ position: { x: 70, y: 115 } })
  const mark = await p.locator('.summary strong').innerText()
  assert.match(mark, /我的旗帜.*-/)
  await click('信标全览')
  await click('地图上的沼泽信标')
  await press('Escape')
  await waitFor('沼泽信标')
  if (process.env.MAP_SHOTS)
    await p.screenshot({ path: join(process.env.MAP_SHOTS, 'bearing.png') })
  await press('Escape')
  await click('保存并返回主菜单')
  await p.reload()
  await click('继续 · 风铃谷')
  await waitFor('沼泽信标')
  await press('m')
  await click('去旗帜')
  assert.equal(await p.locator('.summary strong').innerText(), mark)
  await click('清除旗帜')
  assert.equal(await p.getByRole('button', { name: '去旗帜' }).count(), 0)
  await click('在脚下插旗')
  await click('返回游戏')
  await waitFor('已抵达')
  await press('m')
  await p.getByRole('button', { name: /⌂ 出生点/ }).click()
  await press('m')
  await waitFor('出生点')
  await press('Escape')
  await click('保存并返回主菜单')
  await start()
  await press('m')
  assert.equal(await p.locator('.marker').count(), 6)
  assert.equal(
    await p.getByRole('button', { name: '自动就近' }).getAttribute('aria-pressed'),
    'true',
  )
  await press('m')
  console.log('overview, local view, pin, spawn, saved goal, same-seed isolation passed')
  if (process.env.FLIGHT) {
    // One continuous fresh world. Only normal controls and HUD, no loaded fixtures or teleportation.
    await p.setViewportSize({ width: 1280, height: 720 })
    const coords = async () =>
      (await p.locator('section b').first().innerText()).match(/-?\d+\.\d+/g).map(Number)
    async function steer(axis, target, negative, positive, speed) {
      for (let i = 0; i < 6; i++) {
        const delta = target - (await coords())[axis]
        if (Math.abs(delta) < 0.86) return
        const key = delta < 0 ? negative : positive
        await p.keyboard.down(key)
        await p.waitForTimeout(Math.max(40, (Math.abs(delta) * 1000) / speed))
        await p.keyboard.up(key)
        await p.waitForTimeout(370)
      }
      throw Error(
        'could not steer to ' + axis + ':' + target + ' from ' + (await coords()).join(','),
      )
    }
    await press('f')
    for (const [name, x, y, z] of [
      ['草原', 6, 48, 19],
      ['森林', -9, 46, 19],
      ['雪山', 36, 50, 49],
      ['沙漠', 21, 44, -71],
      ['沼泽', -99, 45, 139],
    ]) {
      await choose(name)
      await steer(1, 86, 'ShiftLeft', 'Space', 9)
      await steer(0, x + 0.5, 'a', 'd', 11)
      await steer(2, z + 1.5, 'w', 's', 11)
      await steer(1, y + 1.65, 'ShiftLeft', 'Space', 9)
      console.log('arrived', name, await coords(), await hud.innerText())
      await waitFor('按 R 点亮')
      await press('r')
      await p
        .locator('.target')
        .filter({ hasText: name + '信标已点亮' })
        .waitFor()
    }
    await p.getByText('五座信标已点亮').waitFor()
    await press('m')
    assert.equal(await p.locator('.site .lit').count(), 5)
    console.log('all five beacons activated on one continuous flight')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  await server.close()
}
