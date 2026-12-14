from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as w:
 b=w.chromium.launch(channel='chrome')
 p=b.new_page(viewport={'width':1120,'height':630})
 p.on('console',lambda m:print(m.text[:800]) if m.type=='error' else None)
 p.on('pageerror',lambda err: print(err))
 p.set_default_timeout(12000)
 p.goto(Path(__file__).with_name('index.html').resolve().as_uri())
 e=p.evaluate
 p.click('#preview')
 p.screenshot(path=str(Path(__file__).with_name('select.jpg')))
 print(p.locator('#floorList button').count())
 p.click('[data-floor="8"]')
 print(e("[level,flat,actors.length,deposits.length]"))
 p.screenshot(path=str(Path(__file__).with_name('cavern.jpg')))
 print(e("""()=>{
 const test=(b,s)=>{if(!b)throw Error(s+JSON.stringify([player,phase,hp,caveStage]))}
 player.x=3.5;player.y=6.5;update(.05);test(deposits[0].due,'arm')
 for(let i=0;i<18;i++)update(.1)
 test(phase==='caught'&&!hp,'death');update(2);test(hp===100,'retry')
 function go(x,y){for(let j=0;j<200&&Math.hypot(player.x-x,player.y-y)>.07;j++){
 player.a=Math.atan2(y-player.y,x-player.x);keys.add('KeyW');update(.05);keys.clear();if(phase==='win')return;test(phase==='play','travel')}}
 for(let [x,y] of [[5.6,7.5],[6.5,5.5],[8.5,4.5],[9.5,4.5],[9.5,9.5],[13.5,10.5],[16.5,10.5],[17.5,7.5],[21.5,7.5]])go(x,y)
 test(phase==='win','exit');return 'pass'}"""))
 for n in [0,1,2,3,4,5,5.1,6,6.1,6.2,7,8]:
  p.click('#preview')
  p.click(f'[data-floor="{n}"]')
  assert e("render(1);phase==='play'&&!flat&&level")==n
  e("menu('win')")
 print('12 ok')
 print(e("start(true);descend(7);dive(4);Object.assign(player,{x:signal.x,y:signal.y,alt:signal.alt});hud();interact();render(1);[level,flat]"))
 b.close()