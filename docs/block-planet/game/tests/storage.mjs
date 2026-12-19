import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
const server=await preview({preview:{host:'127.0.0.1',port:4283,strictPort:true}})
const browser=await chromium.launch({channel:'chromium',args:['--enable-gpu','--use-angle=d3d11']})
try{
 const p=await browser.newPage({viewport:{width:1366,height:768}})
 p.setDefaultTimeout(15000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 const click=name=>p.getByRole('button',{name}).click()
 const right=async()=>{await p.mouse.down({button:'right'});await p.mouse.up({button:'right'})}
 const press=key=>p.keyboard.press(key)
 await p.goto('http://127.0.0.1:4283')
 const old={version:2,id:'fixture',name:'溪畔',seed:'晨风',mode:'探索',updated:1,
 bag:Array.from({length:36},(_,i)=>({id:i===0?18:0,n:i===0?7:0})),slot:0,position:[.5,46,.5],
 yaw:0,pitch:-.52,third:false,seconds:0,weather:'晴',energy:100,visited:[],beacons:[],drops:[],edits:[[0,46,-2,26]]}
 await click('世界管理')
 await p.locator('input[type=file]').setInputFiles({name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(old))})
 await click('溪畔 · 探索')
 await p.getByText(/木箱 · 右键储物/).waitFor()
 await right()
 await p.locator('.bag .grid button').first().click()
 await p.locator('.storage').getByText('木板').waitFor()
 await press('Escape')
 await p.mouse.down();await p.waitForTimeout(1200);await p.mouse.up()
 await p.getByText('请先取出箱内物品').waitFor()
 await press('Escape');await click('保存并返回主菜单')
 await p.reload()
 await click('继续 · 溪畔')
 await p.getByText(/木箱 · 右键储物/).waitFor()
 await right()
 assert.equal(await p.locator('.storage .grid small').innerText(),'7')
 await p.locator('.storage .grid button').first().click()
 await press('Escape');await press('Escape');await click('保存并返回主菜单');await click('世界管理')
 const dl=p.waitForEvent('download');await click('导出')
 const file=await dl
 const data=JSON.parse(gunzipSync(Buffer.concat(await (await file.createReadStream()).toArray())).toString())
 assert.equal(data.version,3);assert.equal(data.bag[0].n,7)
 assert.equal(data.chests[0].items.some(s=>s.n),false)
 assert.deepEqual(errors,[])
 console.log('v2 import, deposit, dismantle guard, reload, withdraw, v3 gzip export passed')
}finally{await browser.close();await server.close()}