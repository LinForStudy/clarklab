import * as T from 'three'
import { blocks } from './blocks'
import { destination, guidance } from './navigation'
import { beacons, nearest } from './quest'
import { take, give } from './inventory'
import { Resolution } from './resolution'
import { chime, preferences, type Settings } from './settings'
import { LocalLights } from './lighting'
import { Meadow } from './meadow'
import {openChest} from './containers'
import { Animals } from './animals'
import { Climate } from './climate'
import { Sandbox } from './sandbox'
import { useGame } from './store'
import { fresh, label, type Mode } from './inventory'
import { sky } from './sky'
import { Player } from './player'
import { avatar } from './avatar'
import { World } from './world'
function heap() {
  const mem = (performance as Performance & { memory?: { usedJSHeapSize: number } }).memory
  return mem ? 'JS Heap ' + Math.round(mem.usedJSHeapSize / 1048576) + ' MB' : 'JS Heap —'
}
export class Runtime {
  ui = useGame()
  sandbox = new Sandbox()
  renderer = new T.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' })
  scene = new T.Scene()
  cam = new T.PerspectiveCamera(68, 1, 0.055, 260)
  sun = new T.DirectionalLight(0xfff0cb, 2.05)
  sky = sky()
  lights = new LocalLights()
  meadow = new Meadow()
  life = new Animals('晨风')
  climate = new Climate()
  hero = avatar()
  player = new Player()
  world = new World('晨风')
  settings = preferences()
  private resolution = new Resolution()
  playing = false
  active = false
  debug = false
  sensitivity = 2
  abort = new AbortController()
  constructor(
    public report: (line: string, detail: string) => void,
    public pause: () => void,
    public bag: () => void,
  ) {
    const { renderer: r, scene, cam, sun } = this
    document.body.prepend(r.domElement)
    r.shadowMap.enabled = true
    r.shadowMap.type = T.PCFShadowMap
    r.shadowMap.autoUpdate = false
    let shadowTime = -Infinity, shadowRevision = -1
    let shadowWorldId = -1
    sun.castShadow = true
    sun.shadow.mapSize.set(768, 768)
    Object.assign(sun.shadow.camera, {
      left: -25,
      right: 25,
      top: 25,
      bottom: -25,
      near: 1,
      far: 110,
    })
    sun.shadow.normalBias = 0.035
    scene.background = new T.Color(0x87d5fa)
    scene.fog = new T.Fog(0xc4ebfa, 33, 84)
    scene.add(
      this.lights,
      this.meadow.mesh,
      this.climate.group,
      this.life.mesh,
      this.sky.group,
      this.world.root,
      this.hero.model,
      sun,
      sun.target,
      new T.HemisphereLight(0xe7f6ff, 0xffe3cb, 1.64),
      new T.AmbientLight(0xffffff, 0.24),
    )
    const chest=(key:string)=>openChest(this.ui.chests,key,!this.world.edits.has(key))
    this.sandbox.openChest=key=>{
      chest(key)
      this.ui.container=key
      this.bag()
    }
    this.sandbox.canBreak=key=>{
      if(chest(key).some(s=>s.n))return false
      this.ui.chests=this.ui.chests.filter(c=>c.address!==key)
      return true
    }
    scene.add(this.sandbox.outline,this.sandbox.drops.mesh)
    this.sandbox.outline.visible = false
    const signal = this.abort.signal
    window.addEventListener(
      'mousedown',
      (e) => {
        if (!this.playing || !this.world.ready) return
        if (e.button === 0) {
          this.sandbox.down = true
          this.sandbox.click = true
        }
        if (e.button === 2) this.sandbox.place = true
      },
      { signal },
    )
    window.addEventListener('mouseup', () => (this.sandbox.down = false), { signal })
    window.addEventListener(
      'wheel',
      (e) => {
        if (this.playing) this.ui.slot = (this.ui.slot + Math.sign(e.deltaY) + 9) % 9
      },
      { signal },
    )
    r.domElement.oncontextmenu = (e) => e.preventDefault()
    const resize = () => {
      cam.aspect = innerWidth / innerHeight
      cam.updateProjectionMatrix()
      r.setSize(innerWidth, innerHeight)
    }
    resize()
    this.configure(this.settings)
    window.addEventListener('resize', resize, { signal })
    window.addEventListener(
      'keydown',
      (e) => {
        if (!this.playing) return
        if (e.code === 'F3') e.preventDefault()
        if (e.repeat) return
        if (e.code === 'Escape') this.pause()
        else if (e.code === 'KeyF' && this.ui.mode === '创造') {
          this.player.flying = !this.player.flying
          this.sandbox.notify(this.player.flying ? '飞行 · 空格升高 Shift 降低' : '结束飞行')
        } else if (e.code === 'KeyR'&&this.world.ready) this.activate()
        else if(e.code==='KeyG'&&this.world.ready){
          this.sandbox.notify(this.life.care(this.world,this.player.p,this.ui.bag[this.ui.slot],this.ui.mode==='创造'))
        }
        else if (e.code === 'KeyE') {
          this.ui.container=''
          this.ui.bench = this.sandbox.near(this.world, this.player)
          this.bag()
        } else if (/^Digit[1-9]$/.test(e.code)) this.ui.slot = Number(e.code.slice(-1)) - 1
        else if (e.code === 'KeyV') this.player.third = !this.player.third
        else if (e.code === 'F3') this.debug = !this.debug
        else this.player.keys.add(e.code)
      },
      { signal },
    )
    window.addEventListener('keyup', (e) => this.player.keys.delete(e.code), { signal })
    window.addEventListener(
      'mousemove',
      (e) => {
        if (!this.playing || (!document.pointerLockElement && !e.buttons)) return
        this.player.yaw -= e.movementX * 0.001 * this.sensitivity
        this.player.pitch = T.MathUtils.clamp(
          this.player.pitch - e.movementY * 0.001 * this.sensitivity,
          -1.53,
          1.53,
        )
      },
      { signal },
    )
    document.addEventListener(
      'pointerlockchange',
      () => {
        if (!document.pointerLockElement && this.playing) this.pause()
      },
      { signal },
    )
    window.addEventListener(
      'blur',
      () => {
        if (this.playing) this.pause()
      },
      { signal },
    )
    r.domElement.onclick = () => {
      if (this.playing) this.lock()
    }
    let last = performance.now(),
      since = last,
      lastGuide = 0,
      frames = 0,
      acc = 0
    r.setAnimationLoop((now) => {
      const frameMs = now - last
      const dt = Math.max(0, Math.min(0.1, frameMs / 1000))
      last = now
      const { player: a, world: w, hero: h } = this,
        p = a.p
      const stats = w.update(p.x, p.z, p.y)
      if (this.playing && this.ui.mode === '和平生存') {
        this.ui.energy = T.MathUtils.clamp(
          this.ui.energy + dt * (a.keys.has('ShiftLeft') ? -6 : 3),
          0,
          100,
        )
        a.exhausted = this.ui.energy < 1
      }
      if (this.playing && w.ready) {
        acc += dt
        while (acc >= 1 / 60) {
          a.tick(w.read)
          acc -= 1 / 60
        }
      }
      h.model.position.copy(p)
      h.model.rotation.y = this.active ? a.yaw : 2.92
      const selected = this.active ? this.ui.bag[this.ui.slot]?.id : 0
      h.animate(
        a.stride,
        a.grounded || !this.active,
        selected ? blocks[selected]?.color || 'b4c3cb' : undefined,
        selected >= 40 && selected<=45,
        this.sandbox.down,
      )
      if (this.active) a.camera(cam, w.read, this.settings.cameraDistance, this.playing ? dt : 0)
      else {
        cam.position.set(p.x - 1 + Math.sin(now * 0.00025) * 0.48, p.y + 2.35, p.z + 3.8)
        cam.lookAt(p.x - 2.5, p.y + 1, p.z - 1)
      }
      h.model.visible = !this.active || (a.third && cam.position.distanceToSquared(p) > 3)
      sun.target.position.copy(p)
      const delta = this.playing || !this.active ? dt : 0
      const gen = this.life.gen,
        land = gen.sample(Math.floor(p.x), Math.floor(p.z))
      if (this.playing && !this.ui.visited.includes(land.biome)) this.ui.visited.push(land.biome)
      this.climate.update(
        delta,
        p,
        sun,
        this.sky.group,
        scene,
        gen.hash(11, Math.floor(this.climate.seconds / 100)) / 4294967296,
        land.biome === '雪山',
      )
      this.lights.update(w, p)
      this.meadow.update(w, gen, p)
      this.life.update(delta, w, p, this.climate.night, this.ui.bag[this.ui.slot].id === 1)
      if (this.playing && w.ready)
        this.ui.target = this.sandbox.update(dt, w, a, cam, this.ui.bag, this.ui.mode, this.ui.slot)
      else this.sandbox.outline.visible = false
      if(this.playing&&w.ready){
        const picked=this.sandbox.drops.update(dt,p,w,this.ui.bag)
        if(picked)this.sandbox.notify('拾取 '+label(picked))
      }
      this.sky.group.position.copy(p)
      this.sky.group.rotation.y = now * 0.000009
      if (this.settings.quality === 0) {
        if (!this.playing || !w.ready || document.hidden) this.resolution.resetWindow()
        else {
          const scale = this.resolution.sample(frameMs)
          if (scale !== undefined) r.setPixelRatio(scale)
        }
      }
      // Refresh moving shadows at 30 Hz, immediately after terrain edits or world changes.
      if (r.shadowMap.enabled && (shadowWorldId !== w.root.id || shadowRevision !== w.revision || now - shadowTime >= 1000 / 30)) {
        shadowTime = now
        shadowWorldId = w.root.id
        shadowRevision = w.revision
        r.shadowMap.needsUpdate = true
      }
      r.render(scene, cam)
      frames++
      if (this.playing && w.ready && now - lastGuide >= 80) {
        const ui = this.ui
        const goal = destination(ui.route, beacons(gen), ui.beacons, p)
        ui.guide = goal
          ? guidance(p, a.yaw, goal, ui.beacons, ui.mode === '创造' || ui.bag.some(s => s.id === 16 && s.n > 0))
          : undefined
        lastGuide = now
      }
      if (now - since > 300) {
        const ms = (now - since) / frames
        const total = beacons(gen).length
        this.ui.quest = this.ui.beacons.length === 5 ? '五座信标已点亮'
          : '信标 ' + this.ui.beacons.length + '/' + total + ' · M 选目标 · 靠近按 R'
        this.ui.loading=w.ready?100:Math.min(95,w.columns.size*25)
        this.report(
          !w.ready
            ? w.pool.failures.size
              ? '区块生成异常，请按 Esc 返回重试'
              : '正在生成大陆 · ' + w.columns.size + ' 列'
            : [p.x, p.y, p.z].map((n) => n.toFixed(1)).join('  /  ') +
                ' · ' +
                land.biome +
                ' · ' +
                this.climate.time +
                ' ' +
                this.climate.weather +
                ' · ' +
                (a.third ? '第三人称' : '第一人称'),
          this.debug
            ? [
                ms.toFixed(1) + ' ms   ' + Math.round(1000 / ms) + ' FPS   ' + Math.round(r.getPixelRatio() * 100) + '%',
                stats,
                'Seed ' + w.seed + '   ' + this.life.animals.size + ' animals',
                heap(),
                'Draw Calls ' + r.info.render.calls + '   Triangles ' + r.info.render.triangles,
              ].join('\n')
            : '',
        )
        since = now
        frames = 0
      }
    })
  }
  lock() {
    if (document.pointerLockElement) return
    this.renderer.domElement.requestPointerLock()?.catch(() => console.info('可按住鼠标拖动视角'))
  }
  configure(s: Settings) {
    this.settings = { ...s }
    this.sensitivity = s.sensitivity
    this.cam.fov = s.fov
    this.cam.updateProjectionMatrix()
    this.world.radius = s.radius
    this.renderer.shadowMap.enabled = s.shadows
    this.renderer.shadowMap.needsUpdate = s.shadows
    this.resolution = new Resolution()
    this.renderer.setPixelRatio(s.quality === 0 ? 1 : s.quality)
    this.renderer.setSize(innerWidth, innerHeight)
  }
  activate() {
    const p = this.player.p,
      ui = this.ui
    const site = nearest(beacons(this.life.gen), ui.beacons, p.x, p.z)
    if (!site || Math.hypot(site.x + 0.5 - p.x, site.y - p.y, site.z + 0.5 - p.z) > 4)
      return this.sandbox.notify('请靠近未激活的信标')
    const crystal = ui.bag.find((s) => s.id === 16)
    if (ui.mode !== '创造' && !crystal) return this.sandbox.notify('需要一枚地下星晶')
    if (!this.world.set(site.x, site.y, site.z, 39)) return
    if (crystal && ui.mode !== '创造') take(crystal)
    ui.beacons.push(site.region)
    if (ui.route.target === site.region) ui.route.target = 'auto'
    if(!give(ui.bag,39,8))for(let i=0;i<8;i++)
      this.sandbox.drops.add({id:39,x:site.x+.5,y:site.y+1.3,z:site.z+.5,delay:.2})
    chime(this.settings.volume)
    this.sandbox.notify(site.region + '信标已点亮')
  }
  discard(){
    const s=this.ui.bag[this.ui.slot],p=this.player.p
    if(!s.id)return
    this.sandbox.drops.add({id:s.id,x:p.x,y:p.y+1,z:p.z,delay:2})
    take(s)
  }
  home() {
    this.sandbox.drops.clear()
    this.stop()
    this.active = false
    this.player = new Player()
  }
  start(seed: string, mode: Mode,kind:import('./terrain').WorldKind='大陆') {
    this.debug = false
    this.report('正在生成大陆','')
    this.sandbox.until=0
    this.sandbox.drops.clear()
    this.ui.$reset()
    this.ui.mode = mode
    this.ui.bag = fresh(mode)
    this.ui.slot = 0
    this.ui.target = ''
    this.meadow.last = ''
    this.meadow.mesh.count = 0
    this.scene.remove(this.life.mesh)
    this.life.dispose()
    this.life = new Animals(seed,kind)
    this.scene.add(this.life.mesh)
    this.climate.seconds = 0
    this.scene.remove(this.world.root)
    this.world.dispose()
    this.world = new World(seed,kind)
    this.scene.add(this.world.root)
    this.player = new Player()
    this.player.third = this.settings.third
    this.world.radius = this.settings.radius
    this.active = true
    this.resume()
  }
  resume() {
    this.ui.guide = undefined
    this.playing = true
    this.lock()
  }
  stop() {
    this.sandbox.click = this.sandbox.down = this.sandbox.place = false
    this.sandbox.time = 0
    this.playing = false
    this.player.keys.clear()
    document.exitPointerLock()
  }
  dispose() {
    this.meadow.dispose()
    this.life.dispose()
    this.climate.dispose()
    this.sandbox.dispose()
    this.sky.dispose()
    this.abort.abort()
    this.renderer.setAnimationLoop(null)
    this.world.dispose()
    this.hero.model.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose()
        o.material.dispose()
      }
    })
    this.sun.shadow.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
  }
}
