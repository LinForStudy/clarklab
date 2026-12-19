<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { beacons, regions } from './quest'
import { destination, distance, extent, project, unproject, type Point } from './navigation'
import { colors, drawMap } from './map'
import type { Player } from './player'
import type { Terrain } from './terrain'
import { useGame } from './store'

const props = defineProps<{ terrain: Terrain; player: Player }>()
const emit = defineEmits<{ close: [] }>()
const ui = useGame()
const canvas = ref<HTMLCanvasElement>()
const overview = ref(true)
const sites = [...beacons(props.terrain)].sort(
  (a, b) => regions.indexOf(a.region) - regions.indexOf(b.region),
)
const p = props.player.p
const view = computed(() => extent(p, overview.value, sites, ui.route.flag))
const here = computed(() => project(view.value, p))
const goal = computed(() => destination(ui.route, sites, ui.beacons, p))
const crystals = computed(() => ui.bag.reduce((n, s) => n + (s.id === 16 ? s.n : 0), 0))

watchEffect(() => {
  if (canvas.value) drawMap(canvas.value, props.terrain, view.value)
})
const coords = (q: Point) => Math.floor(q.x) + ', ' + Math.floor(q.z)
const location = (q: Point) => project(view.value, { x: q.x + 0.5, z: q.z + 0.5 })
const place = (q: Point) => ({ left: q.x * 100 + '%', top: q.z * 100 + '%' })
const visible = (q: Point) => q.x >= 0 && q.x <= 1 && q.z >= 0 && q.z <= 1
const markers = computed(() =>
  [
    ...sites.map((s, i) => ({
      id: s.region,
      title: s.region + '信标',
      pos: location(s),
      icon: String(i + 1),
      lit: ui.beacons.includes(s.region),
      selected: goal.value?.region === s.region,
    })),
    {
      id: 'spawn',
      title: '出生点',
      pos: location({ x: 0, z: 0 }),
      icon: '⌂',
      lit: false,
      selected: ui.route.target === 'spawn',
    },
    ...(ui.route.flag
      ? [
          {
            id: 'flag',
            title: '我的旗帜',
            pos: location(ui.route.flag),
            icon: '⚑',
            lit: false,
            selected: ui.route.target === 'flag',
          },
        ]
      : []),
  ].filter((m) => visible(m.pos)),
)
function mark(event: MouseEvent) {
  const box = canvas.value!.getBoundingClientRect()
  ui.route = {
    target: 'flag',
    flag: unproject(
      view.value,
      (event.clientX - box.left) / box.width,
      (event.clientY - box.top) / box.height,
    ),
  }
}
function hereFlag() {
  ui.route = { target: 'flag', flag: { x: Math.floor(p.x), z: Math.floor(p.z) } }
}
function clear() {
  ui.route = { target: ui.route.target === 'flag' ? 'auto' : ui.route.target }
}
</script>

<template>
  <div class="atlas-backdrop">
    <div class="atlas" role="dialog" aria-label="探险地图">
      <div class="chart">
        <div class="toolbar">
          <h3>探险地图</h3>
          <div class="zoom">
            <button :aria-pressed="overview" @click="overview = true">信标全览</button>
            <button :aria-pressed="!overview" @click="overview = false">周边 256 格</button>
          </div>
        </div>
        <div class="sheet">
          <canvas
            ref="canvas"
            width="672"
            height="672"
            aria-label="地形，点击空白处插旗"
            @click="mark"
          ></canvas>
          <svg v-if="goal" viewBox="0 0 100 100" class="path">
            <line
              :x1="here.x * 100"
              :y1="here.z * 100"
              :x2="location(goal).x * 100"
              :y2="location(goal).z * 100"
              stroke="#19354b"
              stroke-width="1.15"
            />
            <line
              :x1="here.x * 100"
              :y1="here.z * 100"
              :x2="location(goal).x * 100"
              :y2="location(goal).z * 100"
              stroke="#ffed86"
              stroke-width=".63"
              stroke-dasharray="1.5 .9"
            />
          </svg>
          <button
            v-for="m in markers"
            :key="m.id"
            class="marker"
            :class="{ lit: m.lit }"
            :style="place(m.pos)"
            :aria-label="'地图上的' + m.title"
            :title="m.title"
            :aria-pressed="m.selected"
            @click="ui.route.target = m.id"
          >
            {{ m.icon }}
          </button>
          <svg
            viewBox="0 0 24 24"
            class="me"
            :style="{
              ...place(here),
              transform: 'translate(-50%, -50%) rotate(' + -player.yaw + 'rad)',
            }"
          >
            <path d="M12 2 22 22 12 18 2 22Z" fill="#ff6841" stroke="#fff" stroke-width="2" />
          </svg>
          <span class="north">↑ 北</span>
          <span class="scale">{{ Math.round(view.width / 4) }} 格</span>
        </div>
        <div class="legend">
          <span v-for="(color, biome) in colors" :key="biome" :style="{ '--biome': color }">{{
            biome
          }}</span>
        </div>
        <div class="tip">橙色箭头是你 · 虚线仅指方向，不会绕开障碍</div>
      </div>
      <div class="guide">
        <div class="progress">
          星光信标 <strong>{{ ui.beacons.length }} / {{ sites.length }}</strong>
        </div>
        <div class="cost">
          {{
            ui.mode === '创造'
              ? '靠近未亮的信标，按 R 免费点亮'
              : '按 R 消耗 1 枚星晶 · 持有 ' + crystals + ' 枚'
          }}
        </div>
        <button
          v-for="(site, index) in sites"
          :key="site.region"
          class="site"
          :aria-pressed="goal?.region === site.region"
          @click="ui.route.target = site.region"
        >
          <span class="badge" :class="{ lit: ui.beacons.includes(site.region) }">{{
            index + 1
          }}</span>
          {{ site.region }}
          <span class="distance">{{ Math.round(distance(p, site)) }} 格</span>
          <span class="status">{{ ui.beacons.includes(site.region) ? '已点亮' : '未点亮' }}</span>
        </button>
        <div class="pair">
          <button :aria-pressed="ui.route.target === 'auto'" @click="ui.route.target = 'auto'">
            自动就近
          </button>
          <button :aria-pressed="ui.route.target === 'spawn'" @click="ui.route.target = 'spawn'">
            ⌂ 出生点
          </button>
        </div>
        <div class="pair">
          <button @click="hereFlag">在脚下插旗</button>
          <template v-if="ui.route.flag">
            <button :aria-pressed="ui.route.target === 'flag'" @click="ui.route.target = 'flag'">
              去旗帜
            </button>
            <button aria-label="清除旗帜" title="清除旗帜" class="clear" @click="clear">×</button>
          </template>
        </div>
        <div class="journal">
          <div>
            探索足迹　{{ Object.keys(colors).filter((b) => ui.visited.includes(b)).length }} / 6
          </div>
          <div class="stamps">
            <span
              v-for="(_, biome) in colors"
              :key="biome"
              :class="{ seen: ui.visited.includes(biome) }"
            >
              {{ ui.visited.includes(biome) ? '✓' : '·' }} {{ biome }}
            </span>
          </div>
        </div>
        <div class="summary">
          <div>当前位置　{{ coords(p) }}</div>
          <strong v-if="goal">→ {{ goal.name }}　{{ coords(goal) }}</strong>
          <strong v-else>当前没有可追踪的信标</strong>
          <div>点地图空白处插旗或移动已有旗帜</div>
        </div>
        <button class="back" @click="emit('close')">返回游戏　M</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.atlas-backdrop {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: #071e337a;
}
.atlas {
  display: flex;
  gap: 24px;
  background: #102d40f7;
  padding: 24px;
  border-radius: 24px;
  box-shadow: 0 18px 80px #0c243f77;
  max-width: 98vw;
  max-height: 96vh;
  overflow: auto;
}
.chart {
  width: clamp(320px, min(60vw, 74vh), 640px);
  flex-shrink: 0;
}
.toolbar,
.progress,
.legend,
.site {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.toolbar {
  margin-bottom: 12px;
}
h3 {
  font-size: 22px;
  margin: 0;
}
.zoom,
.pair {
  display: flex;
  gap: 5px;
}
button {
  margin: 0;
  padding: 8px 10px;
  font-size: 14px;
  background: #244659;
  box-shadow: none;
  color: #ecfaff;
  border-radius: 9px;
  width: auto;
  white-space: nowrap;
}
button[aria-pressed='true'],
.back {
  background: #ffda69;
  color: #13384b;
}
button:hover {
  filter: brightness(1.17);
  transform: none;
}
button:focus-visible {
  outline: 3px solid white;
  outline-offset: 1px;
}
.sheet {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 12px;
  isolation: isolate;
  background: #244659;
}
.sheet canvas {
  width: 100%;
  height: 100%;
  display: block;
  position: static;
  cursor: crosshair;
}
.path,
.me,
.north,
.scale {
  position: absolute;
  pointer-events: none;
}
.path {
  inset: 0;
  width: 100%;
  height: 100%;
}
.me {
  width: 23px;
  height: 23px;
  filter: drop-shadow(0 1px 2px #123c4a);
}
.north,
.scale {
  background: #102d40be;
  color: white;
  padding: 3px;
  font-size: 12px;
  text-align: center;
}
.north {
  right: 10px;
  top: 10px;
  border-radius: 6px;
  padding: 5px 9px;
}
.scale {
  width: 25%;
  left: 12px;
  bottom: 10px;
  border: solid white;
  border-width: 0 2px 2px;
}
.legend {
  margin: 12px 0 8px;
  font-size: 12px;
}
.legend span:before {
  content: '';
  display: inline-block;
  background: var(--biome);
  width: 10px;
  height: 10px;
  border-radius: 3px;
  margin-right: 4px;
}
.tip,
.cost,
.summary {
  font-size: 13px;
  color: #b8d5df;
  line-height: 1.65;
}
.guide {
  width: 266px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  flex-shrink: 0;
}
.progress {
  font-size: 20px;
  font-weight: 800;
  padding: 4px 0;
}
strong {
  color: #ffda69;
}
.cost {
  margin-bottom: 6px;
}
.site {
  width: 100%;
  gap: 10px;
  padding: 9px 12px;
}
.distance {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.status {
  font-size: 12px;
  opacity: 0.83;
}
.badge,
.marker {
  display: grid;
  place-items: center;
  background: #5f4d9c;
  color: white;
  border-radius: 50%;
  width: 23px;
  height: 23px;
  font: 700 13px sans-serif;
}
.marker,
.marker:hover {
  position: absolute;
  transform: translate(-50%, -50%);
  border: 2px solid white;
  box-shadow: 0 2px 4px #0c243f88;
  padding: 0;
  width: 25px;
  height: 25px;
}
.lit {
  background: #087660;
}
.marker[aria-pressed='true'] {
  box-shadow:
    0 0 0 3px #263c4b,
    0 2px 5px #14282d;
  border-color: #ffefb4;
}
.pair button {
  flex: 1;
}
.pair .clear {
  flex: 0;
  font-size: 18px;
  padding: 4px 10px;
}
.journal {
  margin-top: auto;
  padding: 10px 12px;
  background: #0d2537;
  border-radius: 12px;
  font-size: 13px;
  color: #c0dce4;
}
.stamps {
  margin-top: 6px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
  color: #94a8b4;
}
.seen {
  color: #91f3c4;
  font-weight: 700;
}
@media (max-height: 660px) {
  .journal {
    display: none;
  }
}
.summary {
  margin-top: auto;
  padding: 12px 0 4px;
}
.back {
  width: 100%;
  font-size: 17px;
  padding: 12px;
}
@media (max-height: 720px) {
  .atlas {
    padding: 16px;
    gap: 18px;
  }
  .guide {
    gap: 5px;
  }
  .site {
    padding: 6px 12px;
  }
  .chart {
    width: clamp(340px, min(54vw, 71vh), 510px);
  }
  .summary {
    padding: 6px 0 1px;
  }
}
@media (max-width: 710px) {
  .atlas {
    flex-direction: column;
    padding: 16px;
    max-width: 96vw;
  }
  .chart,
  .guide {
    width: min(87vw, 460px);
  }
}
</style>
