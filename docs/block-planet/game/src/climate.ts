import * as T from 'three'
export const weatherChance = 0.24
export function clock(seconds: number) {
  const hours = (seconds / 50 + 9) % 24
  return {
    hours,
    day: T.MathUtils.smoothstep(Math.sin(((hours - 6) * Math.PI) / 12), -0.22, 0.32),
    time: [Math.floor(hours), Math.floor((hours % 1) * 60)]
      .map((n) => String(n).padStart(2, '0'))
      .join(':'),
  }
}
function dots(count: number, size: number, stars: boolean) {
  const coords = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const a = i * 13.421,
      r = stars ? 105 : 16
    coords.set(
      [
        Math.cos(a) * r * (stars ? 1 : (i % 71) / 71),
        stars ? (i % 97) + 4 : i % 36,
        Math.sin(a) * r * (stars ? 1 : (i % 71) / 71),
      ],
      i * 3,
    )
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.BufferAttribute(coords, 3))
  return new T.Points(
    g,
    new T.PointsMaterial({ size, color: 0xfaffff, fog: false, transparent: true }),
  )
}
export class Climate {
  group = new T.Group()
  stars = dots(900, 0.3, true)
  rain = dots(1450, 0.065, false)
  sun = new T.Mesh(
    new T.BoxGeometry(9, 9, 9),
    new T.MeshBasicMaterial({ color: 0xffee97, fog: false }),
  )
  moon = new T.Mesh(
    new T.BoxGeometry(6, 6, 6),
    new T.MeshBasicMaterial({ color: 0xcfefff, fog: false }),
  )
  seconds = 0
  weather = '晴'
  time = '09:00'
  night = false
  constructor() {
    this.group.add(this.stars, this.rain, this.sun, this.moon)
  }
  update(
    dt: number,
    p: T.Vector3,
    light: T.DirectionalLight,
    sky: T.Group,
    scene: T.Scene,
    roll: number,
    snow: boolean,
  ) {
    this.seconds += dt
    const { hours, time, day } = clock(this.seconds)
    this.night = day < 0.3
    this.time = time
    this.weather = roll < weatherChance ? (snow ? '雪' : '雨') : '晴'
    const wet = this.weather !== '晴'
    this.group.position.copy(p)
    this.rain.visible = wet
    this.rain.material.size = snow ? 0.12 : 0.065
    this.rain.position.y = -18 - ((this.seconds * (snow ? 2 : 12)) % 12)
    this.stars.material.opacity = 1 - day
    const angle = ((hours - 6) * Math.PI) / 12
    this.sun.position.set(92 * Math.cos(angle), 92 * Math.sin(angle), -48)
    this.moon.position.copy(this.sun.position).negate()
    light.position.copy(this.sun.position).multiplyScalar(0.48).add(p)
    light.intensity = day * (wet ? 0.85 : 2.05)
    const brightness = (0.16 + 0.84 * day) * (wet ? 0.7 : 1)
    const dome = sky.children[0] as T.Mesh<T.SphereGeometry, T.ShaderMaterial>
    dome.material.uniforms.brightness.value = brightness
    const clouds = sky.children[1] as T.InstancedMesh<T.BoxGeometry, T.MeshBasicMaterial>
    clouds.material.color.setScalar(brightness)
    scene.fog?.color.set(0xc4ebfa).multiplyScalar(brightness)
    for (const obj of scene.children) {
      if (obj instanceof T.HemisphereLight) obj.intensity = 1.64 * brightness
      if (obj instanceof T.AmbientLight) obj.intensity = 0.24 * brightness
    }
  }
  dispose() {
    for (const o of [this.stars, this.rain, this.sun, this.moon]) {
      o.geometry.dispose()
      o.material.dispose()
    }
  }
}
