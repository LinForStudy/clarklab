import {chromium} from 'playwright'
import {preview} from 'vite'
import assert from 'node:assert/strict'
const server=await preview({preview:{host:'127.0.0.1',port:4286,strictPort:true}})
const browser=await chromium.launch({channel:'chromium',args:['--enable-gpu','--use-angle=d3d11']})
try {
 const p=await browser.newPage({viewport:{width:1366,height:768}})
 p.setDefaultTimeout(12000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const click=name=>p.getByRole('button',{name}).click()
 const press=k=>p.keyboard.press(k)
 const brightness=async()=>{
   await p.waitForTimeout(700)
   const shot=await p.screenshot({clip:{x:435,y:425,width:160,height:100}})
   return p.evaluate(async base64=>{
     const img=new Image()
     img.src='data:image/png;base64,'+base64
     await img.decode()
     const ctx=document.createElement('canvas').getContext('2d')
     ctx.drawImage(img,0,0)
     const data=ctx.getImageData(0,0,160,100).data
     return data.reduce((sum,c,i)=>sum+(i%4===3?0:c),0)/48000
   },shot.toString('base64'))
 }
 await p.goto('http://127.0.0.1:4286')
 const edits=[]
 for(let x=-6;x<=6;x++)for(let z=-8;z<=2;z++)edits.push([x,45,z,31])
 const save={version:2,id:'lights',name:'夜游',seed:'晨风',mode:'创造',updated:1,
 bag:Array.from({length:36},(_,i)=>({id:[28,34][i]||0,n:i<2?1:0})),slot:0,position:[.5,46,.5],
 yaw:0,pitch:-.445,third:false,seconds:750,weather:'晴',energy:100,visited:[],beacons:[],drops:[],edits}
 await click('世界管理')
 await p.locator('input[type=file]').setInputFiles({name:'night.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(save))})
 await click('夜游 · 创造')
 await p.getByText(/白石/).first().waitFor()
 const dark=await brightness()
 for(const slot of ['1','2']){
   await press(slot)
   await p.mouse.down({button:'right'});await p.mouse.up({button:'right'})
   const placed=await brightness()
   await press('Escape');await click('保存并返回主菜单')
   await p.reload();await click('继续 · 夜游')
   await p.waitForTimeout(1200)
   const loaded=await brightness()
   assert.equal(await p.locator('.target').innerText(),slot==='1'?'灯笼':'火把')
   await p.mouse.down();await p.mouse.up()
   const removed=await brightness()
   console.log({slot,dark,placed,loaded,removed})
   assert.ok(placed>dark+8 && loaded>dark+8 && Math.abs(removed-dark)<5)
 }
 assert.deepEqual(errors,[])
}finally{await browser.close();await server.close()}