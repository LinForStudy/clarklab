from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome')
 p=b.new_page(viewport={'width':1120,'height':630})
 p.on('console',lambda m:print(m.text[:800]) if m.type=='error' and 'Failed to load resource' not in m.text else None)
 p.on('pageerror',lambda err: print(err))
 p.set_default_timeout(12000)
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 p.click('#play')
 e=p.evaluate
 print(e("""()=>{
 function test(b,label){if(!b)throw Error(label+' '+JSON.stringify([level,stage,phase,player]))}
 function draw(){render(1);test(!flat&&world&&!$('sea3').hidden,'3D')}
 function go(tx,ty,gate=false){
 let sx=floor(player.x),sy=floor(player.y),q=[[sx,sy,[]]],seen=new Set()
 if(gate)light(true)
 for(const [x,y,path] of q){
  if(x===tx&&y===ty){
   let before=level,beforeStage=stage,beforeRoom=guest
   for(const [a,b] of path){
    const last=a===tx&&b===ty;
    if(last&&gate)keys.add('Space')
    for(let j=0;j<30;j++){
     let dx=a+.5-player.x,dy=b+.5-player.y
     if(Math.hypot(dx,dy)<.05)break
     player.a=Math.atan2(dy,dx);keys.add('KeyW');update(.04)
     test(phase==='play','walk')
     if(before!==level||beforeStage!==stage||guest!==beforeRoom){keys.clear();return}
    }
    keys.clear()
   }
   return
  }
  for(let [a,b] of dirs){
   let i=x+a,j=y+b,k=key(i,j)
   if(!seen.has(k)&&can(i+.5,j+.5)){seen.add(k);q.push([i,j,[...path,[i,j]]])}
  }
 }
 throw Error('no path '+level+' '+tx+','+ty)
 }
 draw();keys.add('Space');for(let i=0;i<61;i++)update(.1);test(phase==='caught','heat');update(2)
 test(phase==='play','checkpoint')
 const orig=Math.random;Math.random=()=>0;player.x=player.y=1.25;update(.01);Math.random=orig;test(phase==='red','red room');useItem(2);test(!hotel,'red locked')
 start(true);sanity=40;useItem(0);test(sanity===85,'drink');useItem(2);test(level===5,'skip');start(true)
 for(let i=0;i<3;i++){
  update(.03);let [x,y]=gates[i];test(wallAt(x,y),'gate closed')
  light(true);draw();test(!wallAt(x,y),'gate open');go(x,y,true);test(stage===i+1,'gate pass');draw()
 }
 go(1,16);test(level===1,'office exit')
 wallet.coins=0
 for(let i=1;i<=4;i++){
  draw();go(5,i%2?2:8);test(done&&wallet.coins===5000000*i,'task');draw();go(9,5);test(level===i+1,'elevator')
 }
 draw();go(5,5);test(assigned>=0,'desk')
 go(9,3+2*assigned);if(!guest){player.a=0;update(.02)}test(guest,'hotel');draw();clock=nightAt+1;update(.01);draw();go(2,5);test(level===5.1,'boiler');draw()
 go(9,7);test(action==='jump','jump');interact();test(level===6,'black');draw()
 for(let [x,side] of [...wires,...exits]){
  descend(6);player.x=x+.5;player.a=side*PI/2;keys.add('KeyW')
  for(let j=0;j<65&&level===6;j++)update(.05)
  keys.clear();test(level===(wires.has(x)?6.1:6.2),'branch');draw()
  if(level===6.1){go(1,3);test(done,'food');go(7,5)}else go(11,7)
  test(level===7&&depth===-1,'ocean');draw()
 }
 start(true);enterLevel(4);go(5,2);interact();test(level===6,'rift')
 checkIn();assigned=0;enterLevel(5,true);clock=nightAt+13;update(.02);draw();test(locked,'lock');player.x=2.5;update(.02);test(phase==='locked','ending')
 start(true);enterLevel(1);draw();return 'routes pass'
 }"""))
 p.click('#act')
 p.locator('#wares button').last.click()
 p.locator('#wares button').nth(3).click()
 print(e("[wallet.coins,wallet.pocket,Object.values(wallet.items)]"))
 p.reload();p.click('#play')
 print(e("[wallet.pocket,Object.values(wallet.items)]"))
 print(e("""()=>{player.x=12.5;player.y=7.5;useItem(1);if(stage!==1||bag[1]!==0)throw Error('fire salt');return 'salt ok'}"""))
 p.keyboard.press('Escape')
 assert e("phase==='pause'")
 p.keyboard.press('Escape')
 assert e("phase==='play'")
 p.set_viewport_size({'width':844,'height':390})
 def check_drag():
  e('look=0')
  p.mouse.move(250,200);p.mouse.down();p.mouse.move(280,260)
  assert e('look<0')
  p.mouse.move(280,140);p.mouse.up()
  assert e('look>0')
 check_drag()
 e('descend(7);dive(0)')
 check_drag()
 assert e('!flat')
 p.route('**/world-120.js',lambda r:r.abort())
 p.reload();p.click('#play')
 assert e("flat&&$('sea3').hidden")
 check_drag()
 print('pause, drag, fallback ok')
 b.close()