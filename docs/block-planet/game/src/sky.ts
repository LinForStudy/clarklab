import * as T from 'three'
export function sky() {
  const group = new T.Group()
  const dome = new T.Mesh(
    new T.SphereGeometry(205, 32, 16),
    new T.ShaderMaterial({
      uniforms: { brightness: { value: 1 } },
      side: T.BackSide,
      depthWrite: false,
      vertexShader:
        'varying float alt;void main(){alt=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `uniform float brightness;varying float alt;void main(){
 gl_FragColor=vec4(mix(vec3(.56,.84,.96),vec3(.055,.39,.91),smoothstep(.0,.74,alt)),1.);
 gl_FragColor.rgb*=brightness;
 #include <colorspace_fragment>
 }`,
    }),
  )
  group.add(dome)
  const clouds = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial({ color: 0xfffef6, fog: false }),
    72,
  )
  const m = new T.Matrix4()
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 3; j++) {
      const r = 62 + ((i * 17) % 53)
      m.makeScale(13 + j * 3, 2 + j, 6 + j * 2).setPosition(
        Math.cos(i * 2.4) * r + j * 5,
        16 + (i % 5) * 5 - j,
        Math.sin(i * 2.4) * r + j * 3,
      )
      clouds.setMatrixAt(i * 3 + j, m)
    }
  group.add(clouds)
  return {
    group,
    dispose() {
      clouds.dispose()
      clouds.geometry.dispose()
      clouds.material.dispose()
      dome.geometry.dispose()
      dome.material.dispose()
    },
  }
}
