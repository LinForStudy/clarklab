import * as T from 'three'
import { blocks } from './blocks'
export function materials() {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  for (let t = 1; t <= 39; t++)
    for (let y = 0; y < 16; y++)
      for (let x = 0; x < 16; x++) {
        let id = t === 33 ? (y < 3 + ((x * 7) % 3) ? 1 : 2) : t
        const f = (x * 137 + y * 53 + x * y * 23 + t * 17) % 101
        if (
          ((t === 6 || t === 17) && f < 9) ||
          (t === 11 && x * y > 0 && x < 15 && y < 15 && x + y !== 14)
        )
          continue
        if (t >= 12 && t <= 16 && f > 25) id = 3
        ctx.fillStyle = '#' + blocks[id].color
        const a = (t % 8) * 16 + x,
          b = (t >> 3) * 16 + y
        ctx.fillRect(a, b, 1, 1)
        let shade = (f - 50) / 420
        if ([5, 9, 10, 29].includes(t)) shade -= x % 4 === 0 ? 0.16 : 0
        if (t === 18 || t === 19 || t === 25)
          shade -= y % 5 === 0 || (x + (Math.floor(y / 5) % 2) * 5) % 11 === 0 ? 0.22 : 0
        ctx.fillStyle =
          shade > 0 ? 'rgba(255,255,235,' + shade + ')' : 'rgba(25,22,45,' + -shade + ')'
        ctx.fillRect(a, b, 1, 1)
      }
  const atlas = new T.CanvasTexture(canvas)
  atlas.colorSpace = T.SRGBColorSpace
  atlas.magFilter = atlas.minFilter = T.NearestFilter
  atlas.generateMipmaps = false
  const list = [false, true].map((water) => {
    const mat = new T.MeshLambertMaterial({
      map: atlas,
      vertexColors: true,
      alphaTest: 0.25,
      transparent: water,
      opacity: water ? 0.72 : 1,
      depthWrite: !water,
      side: water ? T.DoubleSide : T.FrontSide,
    })
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader =
        'attribute float tile; varying float vTile;\n' +
        shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n vTile=tile;')
      shader.fragmentShader =
        'varying float vTile;\n' +
        shader.fragmentShader.replace(
          '#include <map_fragment>',
          `
 vec2 coords=(vec2(mod(vTile,8.),7.-floor(vTile/8.))+fract(vMapUv))/8.;
 diffuseColor*=texture2D(map,coords);`,
        )
    }
    return mat
  })
  return {
    list,
    dispose() {
      atlas.dispose()
      list.forEach((m) => m.dispose())
    },
  }
}
