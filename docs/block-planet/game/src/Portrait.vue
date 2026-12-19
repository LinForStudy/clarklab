<script setup lang="ts">
import {blocks} from './blocks'
import {label} from './inventory'
defineProps<{id:number}>()
</script>
<template>
  <div class="portrait">
    <svg viewBox="0 0 100 140" aria-label="探险者装备预览">
      <ellipse cx="50" cy="130" rx="40" ry="6" fill="#102234"/>
      <path fill="#2f4c6a" d="M30 85h18v44H30zM52 85h18v44H52z"/>
      <path fill="#9e4e2c" d="M27 118h21v12H27zM52 118h21v12H52z"/>
      <path fill="#206570" d="M29 56h42v39H29z"/>
      <path fill="#31bfa8" d="M15 58h14v36H15zM71 58h14v36H71z"/>
      <path fill="#ffcf52" d="M27 55h46v9H27zM55 64h10v15H55z"/>
      <path fill="#ffbc8a" d="M28 18h44v37H28zM15 89h14v9H15zM71 89h14v9H71z"/>
      <path fill="#293444" d="M36 32h5v8h-5zM59 32h5v8h-5z"/>
      <path fill="#f46b29" d="M25 5h50v18H25z"/>
      <path fill="#ffb545" d="M21 19h58v6H21z"/>
      <g v-if="id>=40&&id<=45" transform="rotate(-18 20 91)">
        <path fill="#b97137" d="M17 65h6v44h-6z"/>
        <path v-if="id!==40" fill="#d7e8ef" d="M4 62h32v8H4z"/>
      </g>
      <g v-else-if="id" :fill="'#'+blocks[id].color">
        <path d="M5 82l14-7 14 7v17l-14 7-14-7z"/>
        <path fill="#fff4" d="M5 82l14-7 14 7-14 7z"/>
        <path fill="#0003" d="M19 89l14-7v17l-14 7z"/>
      </g>
    </svg>
    <slot/>
    <p>主手 · {{label(id)||'空手'}}</p>
  </div>
</template>
<style scoped>
.portrait{width:148px;flex:none;align-self:center;text-align:center;padding:12px;background:#0d263dcc;border:1px solid #668ba7;border-radius:18px}
.portrait svg{width:100%}
@media(max-width:1150px){.portrait{width:106px}}
</style>