import {parts} from './shapes'
type Block = {
  id: number
  name: string
  color: string
  hardness: number
  solid: boolean
  transparent: boolean
  liquid: boolean
  mineable: boolean
  dropItem: number
  texture: number
  collisionType: string
  renderLayer: string
}
export const blocks: Block[] = []
function add(id: number, name: string, color: string, hardness = 1) {
  const liquid = id === 4,
    transparent = [0, 4, 6, 11, 17].includes(id),
    solid = id !== 0 && !liquid
  blocks[id] = {
    id,
    name,
    color,
    hardness,
    solid,
    transparent,
    liquid,
    mineable: id > 0 && !liquid,
    dropItem: id,
    texture: id,
    collisionType: solid ? 'cube' : 'none',
    renderLayer: liquid ? 'water' : transparent ? 'cutout' : 'solid',
  }
}
add(0, '空气', 'ffffff')
add(1, '草地', '92c94c', 0.45)
add(2, '泥土', 'a77047', 0.4)
add(3, '岩石', '858797', 1.6)
add(4, '水', '36bdda')
add(5, '橡木', '875235')
add(6, '橡树叶', '4b9d41', 0.2)
add(7, '沙', 'f5d88f', 0.4)
add(8, '雪', 'eefaff', 0.35)
add(9, '松木', '563a35')
add(10, '桦木', 'ede6ca')
add(11, '玻璃', 'b4ecff')
add(12, '煤矿', '423e49', 2)
add(13, '铁矿', 'dc9465', 2)
add(14, '金矿', 'ffcb47', 3)
add(15, '钻石矿', '35eee8', 4)
add(16, '星晶', 'ad70ff', 3)
add(17, '松针', '206953')
add(18, '木板', 'dba567')
add(19, '石砖', '8a8e97')
add(20, '苔石', '667c58')
add(21, '仙人掌', '6fa340')
add(22, '砂砾', 'c9af90')
add(23, '冰', '8cd8ff')
add(24, '黏土', 'ac765e')
add(25, '红砖', 'c7694a')
add(26, '木箱', 'bc7139')
add(27, '工作台', 'b87e47')
add(28, '灯笼', 'ffbe42')
add(29, '柳木', '674835')
add(30, '砂岩', 'e2b978')
add(31, '白石', 'ddd4c6')
add(32, '琥珀', 'ff8e22')
add(34, '火把', 'ffb632')
add(35, '栅栏', 'ad8042')
add(36, '木门', '90552b')
add(37, '木台阶', 'dfaf74')
add(38, '星光信标', '6753b5')
blocks[38].mineable = false
add(39, '星光砖', 'ffdb58')
for(let id=46;id<=49;id++)add(id,'木楼梯','c28c56')
for(let id=50;id<=65;id++)add(id,'木门','90552b')
add(66,'木桌','c88b4f')
add(67,'木椅','af7035')
for(const block of blocks){
  if(!block||!parts[block.id])continue
  block.transparent=true
  block.collisionType=block.id===34?'none':'compound'
  block.solid=block.id!==34
  block.dropItem=block.id>=50&&block.id<=65?36:block.id>=46&&block.id<=49?46:block.id
}
export const inventoryId=(id:number)=>id>=40&&id<=45||!!blocks[id]&&blocks[id].dropItem===id&&id!==38
