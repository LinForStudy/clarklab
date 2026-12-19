import { chromium } from 'playwright'
import { preview } from 'vite'
import { writeFile } from 'node:fs/promises'
const server=await preview({preview:{host:'127.0.0.1',port:4279,strictPort:true}})
const browser=await chromium.launch({channel:'chromium',args:['--enable-gpu']})
try{
 const page=await browser.newPage({viewport:{width:1200,height:675}})
 await page.goto('http://127.0.0.1:4279/')
 await page.addStyleTag({content:`
 button,article .pair{display:none!important}
 main{padding-left:5.4vw;background:linear-gradient(90deg,#08274699 0%,#0d334d55 39%,transparent 69%)}
 article{width:575px;overflow:visible;transform:rotate(-4deg);padding:0 0 34px}
 article h1,article h2{font-family:"Microsoft Yahei";font-weight:1000;paint-order:stroke fill;line-height:1.35;-webkit-text-stroke:12px #133946;text-shadow:0 8px #247266,0 16px #123946,0 22px 18px #06243288}
 article h1{font-size:125px;letter-spacing:6px}
 article h2{font-size:77px;letter-spacing:2px;margin:0;color:#ffe25a}
 article small{display:inline-block;background:#123946;color:#ffffed;border-radius:8px;font:900 22px Arial;padding:7px 19px;letter-spacing:2px;margin-bottom:6px}
 `})
 await page.waitForTimeout(2700)
 const cdp=await page.context().newCDPSession(page)
 const {data}=await cdp.send('Page.captureScreenshot',{format:'webp',quality:92})
 await writeFile('block-planet-cover.webp',Buffer.from(data,'base64'))
}finally{await browser.close();server.httpServer.close()}