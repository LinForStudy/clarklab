<script setup lang="ts">
import { shallowRef, ref, onMounted, onUnmounted } from 'vue'
import {
  put,
  remove,
  list,
  download,
  importSave,
  snapshot,
  restore,
  validate,
  type Save,
} from './save'
import { preferences, chime } from './settings'
const settings = ref(preferences())
const worldKind=ref<import('./terrain').WorldKind>('大陆')
function apply() {
  game.configure(settings.value)
  chime(settings.value.volume)
  try {
    localStorage.setItem('planet.config', JSON.stringify(settings.value))
  } catch {
    notice.value = '设置仅本次生效'
  }
  page.value = game.active ? 'pause' : 'home'
}
import Atlas from './Atlas.vue'
import Bag from './Bag.vue'
import { useGame } from './store'
import { label, type Mode } from './inventory'
import './hud.css'
const ui = useGame(),
  mode = ref<Mode>('创造')
import { Runtime } from './runtime'
const page = ref('home'),
  line = ref(''),
  detail = ref(''),
  name = ref('风铃谷'),
  random = () => crypto.getRandomValues(new Uint32Array(1))[0].toString(36),
  seed = ref(random())
let game: Runtime,
  timer: number,
  id = ''
const saves = shallowRef<Save[]>([]),
  notice = ref('')
function error(e: unknown) {
  console.error(e)
  notice.value = '存档操作失败，' + (e instanceof Error ? e.message : '请检查浏览器存储权限')
}
async function refresh() {
  try {
    saves.value = await list()
  } catch (e) {
    error(e)
  }
}
async function save(manual = false) {
  if (!game?.active || !id) return false
  try {
    await put(snapshot(game, id, name.value))
    notice.value = manual ? '世界已保存' : ''
    return true
  } catch (e) {
    error(e)
    return false
  }
}
async function home() {
  if (await save()) {
    game.home()
    id = ''
    await refresh()
    page.value = 'home'
  }
}
function load(s: Save) {
  try {
    s=validate(s)
    id = s.id
    name.value = s.name
    seed.value = s.seed
    mode.value = s.mode
    restore(game, s)
    page.value = 'play'
    notice.value = ''
  } catch (e) {
    error(e)
  }
}
async function erase(s: Save) {
  if (confirm('永久删除「' + s.name + '」？'))
    try {
      await remove(s.id)
      await refresh()
    } catch (e) {
      error(e)
    }
}
async function upload(e: Event) {
  const el = e.target as HTMLInputElement,
    file = el.files?.[0]
  if (file)
    try {
      await importSave(file)
      notice.value = '已导入为新世界'
      await refresh()
    } catch (err) {
      error(err)
    }
  el.value = ''
}
function hidden() {
  if (document.hidden) void save()
}
onMounted(() => {
  void refresh()
  timer = window.setInterval(() => void save(), 30000)
  document.addEventListener('visibilitychange', hidden)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', hidden)
})
onMounted(
  () =>
    (game = new Runtime(
      (l, d) => {
        line.value = l
        detail.value = d
      },
      () => {
        game.stop()
        page.value = 'pause'
        void save()
      },
      () => {
        game.stop()
        page.value = 'bag'
      },
    )),
)
function resumePlay() {
  game.resume()
  page.value = 'play'
}
function key(e: KeyboardEvent) {
  if (e.repeat) return
  if (page.value === 'play' && e.code === 'KeyM') {
    game.stop()
    page.value = 'map'
    return
  }
  if (page.value === 'map' && ['KeyM', 'Escape'].includes(e.code)) {
    e.stopImmediatePropagation()
    resumePlay()
    return
  }
  if (
    page.value === 'bag' &&
    !e.repeat &&
    (e.code === 'Escape' || (e.code === 'KeyE' && !(e.target instanceof HTMLInputElement)))
  ) {
    e.stopImmediatePropagation()
    resumePlay()
  }
}
onMounted(() => window.addEventListener('keydown', key, true))
onUnmounted(() => window.removeEventListener('keydown', key, true))
onUnmounted(() => game.dispose())
function newWorld() {
  seed.value = random()
  page.value = 'create'
}
function enter() {
  id = crypto.randomUUID()
  game.start(seed.value.trim() || random(), mode.value,worldKind.value)
  page.value = 'play'
  void save()
}
function full() {
  if (document.fullscreenElement) document.exitFullscreen()
  else document.documentElement.requestFullscreen()
}
</script>
<template>
  <main v-if="page !== 'play'">
    <article v-if="page === 'home'">
      <small>✦　B L O C K　 P L A N E T</small>
      <h1>方块星球</h1>
      <h2>奇 妙 大 陆</h2>
      <button v-if="saves.length" @click="load(saves[0])">继续 · {{ saves[0].name }}</button>
      <button
        @click="newWorld"
      >
        ＋　创建新世界
      </button>
      <button class="sub" @click="page = 'worlds'">世界管理</button>
      <div class="pair">
        <button class="sub" @click="page = 'settings'">设置</button
        ><button class="sub" @click="page = 'help'">探险手册</button>
      </div>
    </article>
    <form v-else-if="page === 'worlds'" class="worlds" @submit.prevent="page = 'home'">
      <h3>本地世界</h3>
      <div v-for="s in saves" :key="s.id">
        <button type="button" @click="load(s)">{{ s.name }} · {{ s.mode }}</button>
        <p>种子 {{ s.seed }} · {{ new Date(s.updated).toLocaleString() }}</p>
        <button type="button" class="sub" @click="download(s)">导出</button>
        <button type="button" class="sub" @click="erase(s)">删除</button>
      </div>
      <label>导入本地存档<input type="file" accept=".json,.gz" @change="upload" /></label>
      <button>返回</button>
    </form>
    <form v-else-if="page === 'create'" @submit.prevent="enter">
      <h3>创建世界</h3>
      <label>世界名称<input v-model="name" maxlength="20" required pattern=".*\S.*" /></label>
      <label
        >世界种子<button type="button" class="link" @click="seed = random()">随机生成 ↻</button
        ><input v-model="seed" maxlength="48" required
      /></label>
      <label>世界类型<select v-model="worldKind"><option>大陆</option><option>群岛</option><option>高原</option></select></label>
      <select aria-label="游戏模式" v-model="mode">
        <option>创造</option>
        <option>探索</option>
        <option>和平生存</option>
      </select>
      <button>进入世界　→</button>
      <button type="button" class="sub" @click="page = 'home'">返回</button>
    </form>
    <form
      v-else-if="page === 'pause'"
      @submit.prevent="resumePlay"
    >
      <h3>探险暂停</h3>
      <button>继续游戏</button
      ><button type="button" class="sub" @click="save(true)">保存世界</button
      ><button type="button" class="sub" @click="page = 'settings'">设置</button
      ><button type="button" class="sub" @click="home">保存并返回主菜单</button>
    </form>
    <form class="prefs" v-else-if="page === 'settings'" @submit.prevent="apply">
      <h3>游戏设置</h3>
      <label
        >鼠标灵敏度 {{ settings.sensitivity
        }}<input type="range" v-model.number="settings.sensitivity" min=".5" max="5" step=".25"
      /></label>
      <label
        >视野 {{ settings.fov }}°<input
          type="range"
          v-model.number="settings.fov"
          min="50"
          max="95"
      /></label>
      <label
        >视距 {{ settings.radius }} 区块<input
          type="range"
          v-model.number="settings.radius"
          min="2"
          max="8"
      /></label>
      <label
        >第三人称距离 {{ settings.cameraDistance }} 格<input
          type="range"
          v-model.number="settings.cameraDistance"
          min="2"
          max="7"
          step=".5"
      /></label>
      <label
        >信标音量<input type="range" v-model.number="settings.volume" min="0" max="1" step=".05"
      /></label>
      <select aria-label="渲染画质" v-model.number="settings.quality">
        <option value="0">自动画质（50%–100%）</option>
        <option value="1">原始分辨率</option>
        <option value="0.75">均衡画质</option>
        <option value="0.5">流畅画质</option>
      </select>
      <label><input type="checkbox" v-model="settings.shadows" /> 动态阴影</label>
      <label><input type="checkbox" v-model="settings.third" /> 新世界默认第三人称</label>
      <button>应用并返回</button>
    </form>
    <Atlas
      v-else-if="page === 'map'"
      :terrain="game.life.gen"
      :player="game.player"
      @close="resumePlay"
    />
    <Bag
      v-else-if="page === 'bag'"
      :bag="ui.bag"
      :slot="ui.slot"
      :creative="ui.mode === '创造'"
      :bench="ui.bench"
      :chest="ui.chests.find(c=>c.address===ui.container)?.items"
      @discard="game.discard()"
      @close="resumePlay"
    />
    <form v-else @submit.prevent="page = 'home'">
      <h3>探险手册</h3>
      <small>方块星球 · 单机版<br />存档保存在当前浏览器，可在世界管理中导出。</small>
      <p>
        WASD　移动　　Shift　奔跑<br />空格　跳跃　　V　切换视角<br />鼠标　环顾　　Esc　暂停<br />F3　开发者面板<br />E　背包与合成<br />右键木箱存取物品<br />手持草地按 G 喂食，再按切换跟随<br />M　地图、选信标、插旗或找出生点<br />F　创造飞行
        · Shift 下降<br />R　点亮信标，探索需星晶<br />和平生存中步行恢复体力
      </p>
      <button>返回</button>
    </form>
    <button class="full" @click="full">⛶　全屏</button>
  </main>
  <section v-else>
    <b>{{ name }}　 ·　{{ line }}</b
    ><b class="quest"
      >{{ ui.quest }} {{ ui.mode === '和平生存' ? ' · 体力 ' + Math.round(ui.energy) : '' }}</b
    >
    <div v-if="ui.guide && ui.loading === 100" class="bearing" role="status">
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="#102c40" stroke="#8dd3d4" />
        <path v-if="ui.guide.close" d="M8 16 14 22 24 10" stroke="#82e9b9" stroke-width="3" fill="none" />
        <path v-else d="M16 4 24 26 16 22 8 26Z" fill="#ffdf69"
          :transform="'rotate(' + ui.guide.angle * 180 / Math.PI + ' 16 16)'" />
      </svg>
      <div>{{ ui.guide.name }} · {{ ui.guide.range }} 格
        <small>{{ ui.guide.hint }}</small>
      </div>
    </div>
    <pre v-if="detail">{{ detail }}</pre>
    <div v-if="ui.loading<100" class="loading">
      <h3>{{line}}</h3><progress :value="ui.loading" max="100"></progress>
      <p>按 M 查看周边地形，按 V 切换视角</p>
    </div>
    <i v-else>+</i>
    <div class="target">{{ ui.target }}</div>
    <footer>左键挖掘　右键放置　G 喂食　E 背包　M 地图　V 视角　Esc 暂停　F3 调试</footer>
    <div class="bar">
      <span v-for="(s, i) in ui.bag.slice(0, 9)" :key="i" :class="{ chosen: i === ui.slot }"
        ><em>{{ i + 1 }}</em
        >{{ label(s.id) }}<small v-if="s.n">{{ ui.mode === '创造' ? '∞' : s.n }}</small></span
      >
    </div>
  </section>
  <b class="notice" v-if="notice">{{ notice }}</b>
</template>
