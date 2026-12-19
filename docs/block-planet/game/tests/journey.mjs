import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
import {gunzipSync} from 'node:zlib'
const server=await preview({preview:{host:'127.0.0.1',port:4285,strictPort:true}})
const browser=await chromium.launch({channel:'chromium',args:['--enable-gpu','--use-angle=d3d11']})
try{
 const p=await browser.newPage({viewport:{width:1366,height:768}})
 p.setDefaultTimeout(15000)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.message)})
 const click=name=>p.getByRole('button',{name}).first().click()
 const press=key=>p.keyboard.press(key)
 await p.goto('http://127.0.0.1:4285')
 let save={version:2,id:'test',name:'旅程',seed:'晨风',mode:'探索',updated:1,
 bag:Array.from({length:36},(_,i)=>({id:i===0?16:0,n:i===0?5:0})),slot:0,
 yaw:0,pitch:-.5,third:false,seconds:0,weather:'晴',energy:100,visited:[],beacons:[],drops:[],edits:[]}
 async function load(name,position){
   await p.locator('input[type=file]').setInputFiles({name:'fixture.json',mimeType:'application/json',
     buffer:Buffer.from(JSON.stringify({...save,name,position}))})
   await click(name+' · 探索')
   await p.getByText(/第一人称/).waitFor()
 }
 async function exportLatest(){
   await press('Escape');await click('保存并返回主菜单');await click('世界管理')
   const dl=p.waitForEvent('download');await click('导出')
   const file=await dl
   return JSON.parse(gunzipSync(Buffer.concat(await (await file.createReadStream()).toArray())).toString())
 }
 await click('世界管理')
 for(const [x,y,z,region] of [[-9,46,19,'森林'],[6,48,19,'草原'],[36,50,49,'雪山'],[21,44,-71,'沙漠'],[-99,45,139,'沼泽']]){
   await load(region,[x+.5,y-1,z+1.5])
   await press('r')
   await p.getByText(region+'信标已点亮').waitFor()
   if(region==='沼泽')await p.getByText('五座信标已点亮').waitFor()
   save=await exportLatest()
   assert.equal(save.beacons.at(-1),region)
   assert.equal(save.bag.filter(s=>s.id===16).reduce((a,b)=>a+b.n,0),5-save.beacons.length)
   assert.equal(save.edits.filter(e=>e[3]===39).length,save.beacons.length)
   console.log(region,save.beacons.length)
 }
 assert.equal(save.bag.find(s=>s.id===39).n,40)
 save.friends=[{home:'0,0',x:2.5,y:46,z:.5,type:1,follow:false}]
 await load('牧场',[.5,46,.5])
 await p.waitForTimeout(1400);await press('g')
 await p.getByText('绵羊开始跟随').waitFor()
 save=await exportLatest()
 assert.equal(save.friends[0].follow,true)
 assert.deepEqual(errors,[])
 console.log('all five rewards and companion persistence passed')
}finally{await browser.close();await server.close()}