import type {Chest} from './containers'
import { freshRoute, type guidance } from './navigation'
import { defineStore } from 'pinia'
import { fresh, type Mode } from './inventory'
export const useGame = defineStore('game', {
  state: () => ({
    mode: '创造' as Mode,
    bag: fresh('创造'),
    slot: 0,
    target: '',
    bench: false,
    loading:0,
    chests:[] as Chest[],
    container:'' ,
    visited: [] as string[],
    beacons: [] as string[],
    energy: 100,
    quest: '',
    route: freshRoute(),
    guide: undefined as ReturnType<typeof guidance> | undefined,
  }),
})
