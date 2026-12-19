import * as T from 'three'
export function avatar() {
  const model = new T.Group(),
    cube = new T.BoxGeometry()
  function part(color: number, x: number, y: number, z: number, w: number, h: number, d: number) {
    const obj = new T.Mesh(cube, new T.MeshLambertMaterial({ color }))
    obj.position.set(x, y, z)
    obj.scale.set(w, h, d)
    obj.castShadow = true
    model.add(obj)
    return obj
  }
  part(0x18626b, 0, 0.9, 0, 0.55, 0.67, 0.36)
  part(0xffc084, 0, 1.44, 0, 0.58, 0.52, 0.55)
  part(0x56332c, 0, 1.5, 0.2, 0.6, 0.46, 0.25)
  part(0xf46b29, 0, 1.75, 0, 0.69, 0.23, 0.68)
  part(0xffad32, 0, 1.65, -0.35, 0.7, 0.075, 0.22)
  part(0xbd562b, 0, 0.93, 0.25, 0.44, 0.51, 0.25)
  part(0xffbd43, 0, 1.06, 0.39, 0.48, 0.19, 0.06)
  part(0xffcd54, 0, 1.2, 0, 0.63, 0.13, 0.5)
  const held = part(0xd6a866, -0.4, 0.7, -0.35, 0.31, 0.31, 0.31)
  const handle = part(0x976033, -0.4, 0.86, -0.37, 0.08, 0.65, 0.08)
  const limbs: T.Mesh[] = []
  for (const i of [-1, 1]) {
    part(0x202131, i * 0.14, 1.44, -0.282, 0.067, 0.105, 0.025)
    limbs.push(
      part(0x273655, i * 0.15, 0.3, 0, 0.25, 0.6, 0.32),
      part(0x28aba0, i * 0.38, 0.92, 0, 0.2, 0.58, 0.31),
    )
  }
  return {
    model,
    animate(
      phase: number,
      ground: boolean,
      color: string | undefined,
      tool: boolean,
      using: boolean,
    ) {
      held.visible = !!color
      handle.visible = tool
      if (color) held.material.color.set('#' + color)
      held.scale.set(tool ? 0.46 : 0.31, tool ? 0.13 : 0.31, tool ? 0.14 : 0.31)
      held.position.y = (tool ? 1.18 : 0.7) + (using ? 0.15 : 0)
      held.position.z = using ? -0.58 : -0.35
      const swing = ground ? Math.sin(phase) * 0.66 : 0.48
      limbs.forEach(
        (o, i) => (o.rotation.x = i === 1 && using ? 1.35 : i === 0 || i === 3 ? swing : -swing),
      )
    },
  }
}
