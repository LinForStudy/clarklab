<script setup lang="ts">
import Portrait from './Portrait.vue'
import {moveStack} from './containers'
import {layout,resolveRecipe} from './patterns'
import { ref, computed } from 'vue'
import { blocks,inventoryId } from './blocks'
import { transfer, craft, recipes, label, type Stack } from './inventory'
const props = defineProps<{ bag: Stack[]; chest?:Stack[]; creative: boolean; bench: boolean; slot: number }>()
defineEmits(['close','discard'])
const query = ref(''),
  category = ref('全部'),
  msg = ref(''),
  drag = ref(-1)
const match = (id: number) =>
  label(id)?.includes(query.value) &&
  (category.value === '全部' || (category.value === '工具' ? id >= 40 && id <= 45 : !!blocks[id]))
const catalog = computed(() =>
  [...blocks.filter((b) => b.id && inventoryId(b.id)).map((b) => b.id), 40, 41, 42, 43, 44, 45].filter(
    match,
  ),
)
const size=props.bench?3:2
const cells=ref<number[]>(Array(size*size).fill(0))
const result=computed(()=>resolveRecipe(cells.value,size))
function material(i:number){
  const id=props.bag[drag.value]?.id
  if(id)cells.value[i]=id
  msg.value=''
}
function preview(index:number){
  const recipe=recipes[index]
  if(recipe.bench&&!props.bench){msg.value='请先靠近工作台';return}
  cells.value=layout(recipe,size)
  const missing=recipe.cost.find(([id,n])=>props.bag.reduce((sum,s)=>sum+(s.id===id?s.n:0),0)<n)
  msg.value=missing?'还缺 '+label(missing[0]):'点击下方结果制作'
}
function equip(){
  if(drag.value<0||drag.value===props.slot)return
  const b=props.bag
  const item=b[props.slot]
  b[props.slot]=b[drag.value]
  b[drag.value]=item
  drag.value=-1
}
function quick(i: number, split = false) {
  const b = props.bag
  if(props.chest&&!split){
    if(b[i].n)msg.value=moveStack(b[i],props.chest)?'已存入':'箱子空间不足'
    return
  }
  const j = b.findIndex(
    (s, k) =>
      k !== i && (split ? !s.id : k < 9 !== i < 9 && (!s.id || (s.id === b[i].id && s.n < 64))),
  )
  if (j >= 0) transfer(b, i, j, split)
}
</script>
<template>
  <div class="bag">
    <Portrait v-if="!chest" :id="bag[slot].id">
      <button class="equip" @dragover.prevent @drop="equip" @click="equip">装备选中项</button>
    </Portrait>
    <div>
      <h3>探险背包</h3>
      <input v-model="query" placeholder="搜索物品" />
      <select v-model="category">
        <option>全部</option>
        <option>方块</option>
        <option>工具</option>
      </select>
      <div class="grid">
        <button
          v-for="(s, i) in bag"
          :key="i"
          draggable="true"
          @dragstart="drag = i"
          @click.exact="chest?quick(i):drag = i"
          @dragover.prevent
          @drop="transfer(bag, drag, i)"
          @contextmenu.prevent="quick(i, true)"
          @click.shift="quick(i)"
          :class="{ dim: s.id && !match(s.id), chosen: i === slot, source: drag === i }"
        >
          {{ label(s.id) }}<small v-if="s.n">{{ s.n }}</small>
        </button>
      </div>
      <p v-if="!chest">拖动换位 · 右键拆分 · Shift 点击快速移动</p>
      <button v-if="!chest&&bag[slot].id" class="sub" @click="$emit('discard')">
        丢弃 1 个{{ label(bag[slot].id) }}
      </button>
      <button @click="$emit('close')">回到世界　E</button>
    </div>
    <div v-if="chest" class="storage">
      <h3>木箱 · {{chest.filter(s=>s.id).length}} / 18</h3>
      <p>{{msg||'点击背包物品存入，点击箱内物品取回'}}</p>
      <div class="grid">
        <button v-for="(item,i) in chest" :key="i" :disabled="!item.n"
          @click="msg=moveStack(item,bag)?'已取回':'背包空间不足'">
          {{label(item.id)}}<small v-if="item.n">{{item.n}}</small>
        </button>
      </div>
    </div>
    <div v-else>
      <h3>{{ creative ? '创造物品库' : bench ? '工作台 · 3×3' : '随身合成 · 2×2' }}</h3>
      <p>{{ creative ? '点击替换当前快捷格' : msg || '靠近工作台可解锁更多配方' }}</p>
      <div v-if="!creative" class="craft">
        <div class="pattern" :style="{gridTemplateColumns:'repeat('+size+', 51px)'}">
          <button v-for="(id,i) of cells" :key="i" @dragover.prevent @drop="material(i)" @click="material(i)" @contextmenu.prevent="cells[i]=0">{{label(id)}}</button>
        </div>
        <button v-if="result" @click="msg=craft(bag,result,bench)">制作 {{label(result.id)}} × {{result.n}}</button>
        <p v-else>拖入材料或选择配方，右键清格</p>
      </div>
      <div class="recipes" :class="{short:!creative}">
        <template v-if="creative"
          ><button v-for="id in catalog" :key="id" @click="bag[slot] = { id, n: 64 }">
            {{ label(id) }}
          </button></template
        >
        <template v-else
          ><button
            v-for="(r, i) in recipes.filter((r) => match(r.id))"
            :key="i"
            @click="preview(recipes.indexOf(r))"
          >
            {{ label(r.id) }} × {{ r.n }}　{{ r.bench ? '⚒' : '' }}<br /><small>{{
              r.cost.map(([id, n]) => label(id) + ' × ' + n).join(' + ')
            }}</small>
          </button></template
        >
      </div>
    </div>
  </div>
</template>
