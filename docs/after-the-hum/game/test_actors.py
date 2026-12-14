from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome')
 p=b.new_page(viewport={'width':1120,'height':630})
 p.on('console',lambda m:print(m.text[:800]) if m.type=='error' else None)
 p.on('pageerror',lambda err: print(err))
 p.set_default_timeout(12000)
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 p.click('#play')
 e=p.evaluate
 print(e("""()=>{
 const ok=(b,m)=>{if(!b)throw Error(m+' '+JSON.stringify([phase,hp,actors[0]]))}
 function tick(n){for(let i=0;i<n;i++)update(.05)}
 function close(n){start(true);enterLevel(n);Object.assign(player,{x:1.65,y:4.5,a:0});tick(35)}
 close(1);ok(actors[0].state==='alert','wake');tick(37);ok(hp===100&&actors[0].state==='strike','cue');tick(14);ok(hp===80,'hit')
 useItem(1);ok(actors[0].state==='repelled'&&bag[1]===0,'salt');tick(120);ok(hp===80,'grace')
 tick(240);ok(phase==='caught'||resets>0,'death');tick(32);ok(hp===100&&phase==='play','retry')
 close(4);tick(60);ok(actors[0].state==='alert'&&actors[0].freeze,'gaze');player.a=3;tick(40);ok(actors[0].pose===1,'release')
 close(2);tick(34);ok(actors[0].kind===1,'crawl');render(1)
 close(3);Object.assign(player,{x:5.5,y:2.5,a:-Math.PI/2});update(.01);ok(done&&actors[3].state==='alert','power');render(1)
 close(5);ok(actors.length===2,'hotel');render(1)
 $('easy').checked=true;tick(100);ok(actors.every(a=>a.state==='sleep'),'calm');$('easy').checked=false
 descend(7);dive(0);render(1);ok(actors.length===5&&actors[0].kind===4,'sea')
 actors[0].alt=0;actors[0].x=10.4;actors[0].y=10.5;immuneUntil=0;hp=100;tick(83);ok(hp===70,'sea hit')
 
 start(true);descend(6);keys.add('ShiftLeft');keys.add('KeyW');tick(130);ok(winded,'fatigue');keys.clear();tick(51);ok(!winded,'recover')
 return 'actors ok'
 }"""))
 print(e("start(true);enterLevel(1);player.x=1.25;player.y=4.5;player.a=0;grace=0;render(1);flat"))
 p.wait_for_timeout(2050)
 p.screenshot(path=str(Path(__file__).with_name('awake.jpg')),quality=92)
 e("start(true);descend(7)")
 print(e("""()=>{
 function check(ok,err){if(!ok)throw Error(err)}
 function swim(x,y){for(let i=0;i<250&&Math.hypot(player.x-x,player.y-y)>.12;i++){player.a=Math.atan2(y-player.y,x-player.x);keys.add('KeyW');update(.05);keys.clear();check(phase==='play','caught '+depth);if(x===7.6&&depth===0)return}}
 dive(-1);swim(7.6,10.5);check(depth===0,'room');
 vine.x=player.x;vine.y=player.y;vine.alt=2;update(.05);check(phase==='play','vertical');vine.alt=0;update(.05);check(phase==='caught','contact');update(2);
 for(let i=0;i<5;i++){check(depth===i,'depth');swim(20,i%2?15:6);swim(signal.x,signal.y);check(action!=='dive','height');keys.add(i%2?'KeyR':'KeyF');for(let j=0;j<23;j++)update(.05);keys.clear();check(action==='dive','signal '+i);interact()}
 check(level===8&&phase==='play','cave entrance');start(true);check(level===0,'reset');return 'pass'}"""))
 p.set_viewport_size({'width':844,'height':390})
 print(e("descend(7);dive(0);render(1);[flat,$('sea3').width,$('sea3').height]"))
 p.click('#rise')
 b.close()