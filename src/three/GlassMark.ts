import * as THREE from 'three'
import { markParts, type Part } from '../lib/mark'

export type Pose = 'home' | 'about' | 'join'

type Piece = {
  mesh: THREE.Mesh
  home: THREE.Vector3
  scatter: THREE.Vector3
  spin: THREE.Euler
  depth: number
  delay: number
}

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

/** A studio of coloured light panels: the mark reflects cyan, sky and navy, never grey. */
function studio() {
  const scene = new THREE.Scene()
  const room = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ color: '#061a45', side: THREE.BackSide }))
  scene.add(room)
  const panel = (color: string, intensity: number, w: number, h: number, pos: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide }))
    m.position.set(...pos)
    m.lookAt(0, 0, 0)
    scene.add(m)
  }
  panel('#ffffff', 3, 6, 2, [-4, 6, 6])
  panel('#62f0d3', 2.2, 10, 4, [6, 2, 4])
  panel('#2d6bff', 2.5, 10, 6, [-7, -3, 2])
  panel('#bdf9ff', 1.6, 3, 12, [0, 0, 9])
  panel('#12b9c5', 1.8, 8, 8, [3, -6, -4])
  return scene
}

/** Fine noise used as a bump and roughness map: the sparkle of the printed glass mark. */
function noiseTexture() {
  const size = 256
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const data = ctx.createImageData(size, size)
  for (let i = 0; i < data.data.length; i += 4) {
    const v = 150 + Math.random() * 105
    data.data[i] = data.data[i + 1] = data.data[i + 2] = v
    data.data[i + 3] = 255
  }
  ctx.putImageData(data, 0, 0)
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(3, 3)
  return tex
}

function shapeFor(p: Part) {
  const s = new THREE.Shape()
  if (p.kind === 'disc') {
    s.absarc(p.c[0], p.c[1], p.r, 0, Math.PI * 2, false)
    return s
  }
  s.moveTo(p.a[0], p.a[1])
  s.quadraticCurveTo(p.outer[0], p.outer[1], p.b[0], p.b[1])
  s.quadraticCurveTo(p.inner[0], p.inner[1], p.a[0], p.a[1])
  return s
}

/**
 * The extruded glass Legions mark. Pure three.js, no React: the hero component
 * owns its lifecycle and feeds it scroll progress and pointer position.
 */
export class GlassMark {
  private renderer: THREE.WebGLRenderer
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
  private root = new THREE.Group()
  private tilt = new THREE.Group()
  private pieces: Piece[] = []
  private dust: THREE.Points
  private clock = new THREE.Clock()
  private raf = 0
  private running = false
  private born = -1
  private pointer = new THREE.Vector2()
  private pointerSmooth = new THREE.Vector2()
  private scroll = 0
  private scrollSmooth = 0
  private compact = false
  private disposables: { dispose(): void }[] = []

  private canvas: HTMLCanvasElement
  private pose: Pose

  constructor(canvas: HTMLCanvasElement, pose: Pose = 'home') {
    this.canvas = canvas
    this.pose = pose
    const mobile = window.matchMedia('(max-width: 760px), (pointer: coarse)').matches
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2))
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.05
    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    const pmrem = new THREE.PMREMGenerator(this.renderer)
    const envScene = studio()
    const env = pmrem.fromScene(envScene, 0.02).texture
    envScene.traverse((o) => {
      const m = o as THREE.Mesh
      m.geometry?.dispose()
      ;(m.material as THREE.Material | undefined)?.dispose?.()
    })
    this.scene.environment = env
    this.disposables.push(env, pmrem)

    this.camera.position.set(0, 0, 7.2)
    this.scene.add(this.tilt)
    this.tilt.add(this.root)

    const key = new THREE.DirectionalLight('#bffcff', 2.4)
    key.position.set(-3, 4, 5)
    const rim = new THREE.PointLight('#62f0d3', 30, 14)
    rim.position.set(3.5, 1.5, 2)
    const under = new THREE.PointLight('#2d6bff', 40, 14)
    under.position.set(-2, -3, 2.5)
    this.scene.add(key, rim, under, new THREE.AmbientLight('#0a2a6b', 0.6))

    const grain = noiseTexture()
    this.disposables.push(grain)
    const glass = (color: string, transmission: number) =>
      new THREE.MeshPhysicalMaterial({
        color,
        metalness: 0.55,
        roughness: 0.2,
        roughnessMap: grain,
        bumpMap: grain,
        bumpScale: 0.6,
        clearcoat: 1,
        clearcoatRoughness: 0.06,
        iridescence: 0.85,
        iridescenceIOR: 1.35,
        iridescenceThicknessRange: [180, 620],
        transmission: mobile ? 0 : transmission * 0.25,
        thickness: 0.8,
        ior: 1.4,
        envMapIntensity: 1.6,
      })
    const light = glass('#17cbb6', 0.12)
    const deep = glass('#1534c4', 0.2)
    this.disposables.push(light, deep)

    const rand = (n: number) => {
      const x = Math.sin(n * 91.7) * 43758.5453
      return x - Math.floor(x)
    }
    markParts.forEach((part, i) => {
      const geo = new THREE.ExtrudeGeometry(shapeFor(part), {
        depth: part.kind === 'disc' ? 0.2 : 0.16,
        bevelEnabled: true,
        bevelThickness: 0.06,
        bevelSize: 0.035,
        bevelSegments: mobile ? 4 : 8,
        curveSegments: mobile ? 36 : 64,
      })
      geo.translate(0, 0, -0.1)
      this.disposables.push(geo)
      const mesh = new THREE.Mesh(geo, part.tone === 'light' ? light : deep)
      this.root.add(mesh)
      const depth = (i - (markParts.length - 1) / 2) * 0.55
      this.pieces.push({
        mesh,
        home: new THREE.Vector3(0, 0, part.id.startsWith('orbit') ? -0.04 * i : 0.05 * i),
        scatter: new THREE.Vector3((rand(i + 1) - 0.5) * 7, (rand(i + 7) - 0.5) * 5, -6 - rand(i + 3) * 6),
        spin: new THREE.Euler((rand(i + 2) - 0.5) * 3, (rand(i + 5) - 0.5) * 3, (rand(i + 9) - 0.5) * 2),
        depth,
        delay: i * 0.09,
      })
    })

    // Ambient dust: a slow field of cyan points behind the mark.
    const count = mobile ? 260 : 700
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.2 + rand(i * 3.1) * 5
      const a = rand(i * 1.7) * Math.PI * 2
      pos[i * 3] = Math.cos(a) * r
      pos[i * 3 + 1] = (rand(i * 5.3) - 0.5) * 7
      pos[i * 3 + 2] = Math.sin(a) * r - 3
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const dustMat = new THREE.PointsMaterial({ color: '#8ff7e6', size: 0.022, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })
    this.dust = new THREE.Points(dustGeo, dustMat)
    this.scene.add(this.dust)
    this.disposables.push(dustGeo, dustMat)

    this.resize()
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.canvas
    if (!w || !h) return
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.compact = w / h < 0.9
    this.camera.updateProjectionMatrix()
  }

  setPointer(x: number, y: number) {
    this.pointer.set(x, y)
  }

  setScroll(p: number) {
    this.scroll = clamp(p)
  }

  start() {
    if (this.running) return
    this.running = true
    if (this.born < 0) this.born = this.clock.getElapsedTime()
    const loop = () => {
      if (!this.running) return
      this.frame()
      this.raf = requestAnimationFrame(loop)
    }
    this.raf = requestAnimationFrame(loop)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
  }

  /** One still frame, assembled: used for reduced motion. */
  still() {
    this.born = -100
    this.frame()
  }

  private frame() {
    const t = this.clock.getElapsedTime()
    const life = t - this.born
    this.pointerSmooth.lerp(this.pointer, 0.06)
    this.scrollSmooth += (this.scroll - this.scrollSmooth) * 0.09
    const s = this.scrollSmooth

    for (const pc of this.pieces) {
      const k = easeOutExpo(clamp((life - 0.15 - pc.delay) / 1.9))
      const m = pc.mesh
      // assemble from scatter, then fan out in depth as the visitor scrolls
      m.position.set(
        THREE.MathUtils.lerp(pc.scatter.x, pc.home.x, k),
        THREE.MathUtils.lerp(pc.scatter.y, pc.home.y, k),
        THREE.MathUtils.lerp(pc.scatter.z, pc.home.z, k) + pc.depth * s * 2.4,
      )
      m.rotation.set(pc.spin.x * (1 - k), pc.spin.y * (1 - k), pc.spin.z * (1 - k))
    }

    const layout = this.layoutFor()
    const idle = Math.sin(t * 0.6) * 0.08
    this.root.rotation.set(-0.12 + idle * 0.5 + s * 0.35, -0.35 + idle + s * 1.4, s * -0.25)
    this.root.scale.setScalar(layout.scale * (1 + s * 0.35))
    this.root.position.set(layout.x - s * layout.x * 0.6, layout.y + Math.sin(t * 0.8) * 0.06 + s * 0.4, 0)
    this.tilt.rotation.set(this.pointerSmooth.y * 0.22, this.pointerSmooth.x * 0.35, 0)

    this.dust.rotation.y = t * 0.03 + this.pointerSmooth.x * 0.1
    this.dust.position.y = s * 1.5
    this.camera.position.z = 7.2 - s * 1.8
    this.renderer.render(this.scene, this.camera)
  }

  private layoutFor() {
    if (this.compact) {
      if (this.pose === 'about') return { x: 0.35, y: 1.55, scale: 0.62 }
      if (this.pose === 'join') return { x: 0.3, y: 1.05, scale: 0.78 }
      return { x: 0, y: 0.72, scale: 0.9 }
    }
    switch (this.pose) {
      case 'about':
        return { x: 1.75, y: 0.05, scale: 1.0 }
      case 'join':
        return { x: 1.85, y: 0.2, scale: 0.95 }
      default:
        return { x: 1.45, y: 0.3, scale: 1.02 }
    }
  }

  dispose() {
    this.stop()
    this.disposables.forEach((d) => d.dispose())
    this.renderer.dispose()
  }
}
