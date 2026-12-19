import {expect,test} from 'vitest'
import {recipes,fresh,craft,give} from '../src/inventory'
import {layout,resolveRecipe} from '../src/patterns'
test.each(recipes.map(r=>[r.id,r] as const))('recipe %i exactly matches its cost and crafts once',(_,r)=>{
  const size=r.bench?3:2
  const cells=layout(r,size)
  expect(resolveRecipe(cells,size)).toEqual(r)
  const bag=fresh('探索')
  for(const id of cells)if(id)give(bag,id)
  expect(craft(bag,r,r.bench)).toContain('获得')
  expect(bag.filter(s=>s.n)).toEqual([{id:r.id,n:r.n}])
  if(r.bench)expect(resolveRecipe(layout(r,2),2)).toBeUndefined()
})
test('translated pattern and blank grid',()=>{
 expect(resolveRecipe([0,18,0,18],2)?.id).toBe(40)
 expect(resolveRecipe([0,0,0,0],2)).toBeUndefined()
})