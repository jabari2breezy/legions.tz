/**
 * Liquid glass for every `.glass` element.
 *
 * The refraction model is ported from liquid-glass-js (dashersw, MIT): a rounded-rect
 * signed distance field gives each pixel its distance to the edge and the surface normal;
 * the bend is the sum of a rim term, an edge term and a corner boost, each an exponential
 * falloff from the edge. liquid-glass-js renders that in WebGL over a one-off html2canvas
 * snapshot, which cannot follow scrolling, video or our 3D canvas. Here the same field is
 * baked into a displacement map and applied live through `backdrop-filter: url(#…)`, so
 * the glass refracts whatever is really behind it, every frame, with no extra WebGL context.
 *
 * Chromium supports SVG filters in backdrop-filter; Safari and Firefox keep the blurred,
 * saturated, specular glass from CSS without the edge bend.
 */

const NS = 'http://www.w3.org/2000/svg'
const maps = new Map<string, string>()
let svg: SVGSVGElement | null = null
let counter = 0

// Tuned from the library's defaults for UI-sized glass
const EDGE_INTENSITY = 0.9
const RIM_INTENSITY = 0.55
const CORNER_BOOST = 0.35
const EDGE_DISTANCE = 0.09 // per px
const RIM_DISTANCE = 0.35

function sdRoundRect(px: number, py: number, w: number, h: number, r: number) {
  const qx = Math.abs(px - w / 2) - (w / 2 - r)
  const qy = Math.abs(py - h / 2) - (h / 2 - r)
  const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0))
  const inside = Math.min(Math.max(qx, qy), 0)
  return outside + inside - r
}

/** Bakes the displacement field (R = x, G = y, 128 = no bend) for one size and radius. */
function bake(w: number, h: number, r: number) {
  const key = `${w}x${h}r${r}`
  const hit = maps.get(key)
  if (hit) return hit
  // half resolution is plenty: the field is smooth
  const s = 0.5
  const cw = Math.max(2, Math.round(w * s))
  const ch = Math.max(2, Math.round(h * s))
  const c = document.createElement('canvas')
  c.width = cw
  c.height = ch
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(cw, ch)
  const e = 0.75
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const px = (x + 0.5) / s
      const py = (y + 0.5) / s
      const d = -sdRoundRect(px, py, w, h, r) // distance inside, px
      // normal from the SDF gradient
      const nx = sdRoundRect(px + e, py, w, h, r) - sdRoundRect(px - e, py, w, h, r)
      const ny = sdRoundRect(px, py + e, w, h, r) - sdRoundRect(px, py - e, w, h, r)
      const nl = Math.hypot(nx, ny) || 1
      const edge = Math.exp(-Math.max(d, 0) * EDGE_DISTANCE) * EDGE_INTENSITY
      const rim = Math.exp(-Math.max(d, 0) * RIM_DISTANCE) * RIM_INTENSITY
      const cornerD = Math.max(Math.min(px, w - px), Math.min(py, h - py))
      const corner = Math.exp(-cornerD * 0.3) * CORNER_BOOST
      const k = Math.min(1, edge + rim + corner)
      // sample inward from the edge, like light bending through a thick lens
      const dx = (-nx / nl) * k
      const dy = (-ny / nl) * k
      const i = (y * cw + x) * 4
      img.data[i] = 128 + dx * 127
      img.data[i + 1] = 128 + dy * 127
      img.data[i + 2] = 128
      img.data[i + 3] = 255
    }
  }
  ctx.putImageData(img, 0, 0)
  const url = c.toDataURL()
  maps.set(key, url)
  return url
}

function host() {
  if (svg) return svg
  svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('aria-hidden', 'true')
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
  document.body.appendChild(svg)
  return svg
}

function filterFor(el: HTMLElement, w: number, h: number) {
  const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2)
  const strength = parseFloat(el.dataset.refract ?? '') || Math.min(46, Math.max(18, Math.min(w, h) * 0.5))
  let id = el.dataset.lgId
  if (!id) {
    id = `lg-${++counter}`
    el.dataset.lgId = id
  }
  let f = host().querySelector<SVGFilterElement>('#' + id)
  if (!f) {
    f = document.createElementNS(NS, 'filter')
    f.id = id
    f.setAttribute('color-interpolation-filters', 'sRGB')
    f.setAttribute('filterUnits', 'userSpaceOnUse')
    f.setAttribute('primitiveUnits', 'userSpaceOnUse')
    f.innerHTML = `<feImage result="map" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G"/>`
    host().appendChild(f)
  }
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h })) f.setAttribute(k, String(v))
  const image = f.querySelector('feImage')!
  image.setAttribute('href', bake(Math.round(w), Math.round(h), Math.round(r)))
  for (const [k, v] of Object.entries({ x: 0, y: 0, width: w, height: h })) image.setAttribute(k, String(v))
  f.querySelector('feDisplacementMap')!.setAttribute('scale', String(strength))
  el.style.setProperty('--lg-filter', `url(#${id})`)
}

export function initLiquidGlass() {
  // specular sheen follows the pointer on any glass surface
  window.addEventListener('pointermove', (e) => {
    const el = (e.target as HTMLElement | null)?.closest?.<HTMLElement>('.glass')
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }, { passive: true })
  const ua = navigator.userAgent
  const chromium = /Chrome\//.test(ua) && !/Firefox\//.test(ua)
  if (!chromium) return
  document.documentElement.classList.add('lg-refract')
  const ro = new ResizeObserver((entries) => {
    for (const en of entries) {
      const el = en.target as HTMLElement
      const { width, height } = en.contentRect.width ? el.getBoundingClientRect() : { width: 0, height: 0 }
      if (width > 4 && height > 4 && width * height < 900_000) filterFor(el, width, height)
    }
  })
  const seen = new WeakSet<Element>()
  const scan = (root: ParentNode) =>
    root.querySelectorAll('.glass').forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      ro.observe(el)
    })
  scan(document)
  new MutationObserver((muts) => {
    for (const m of muts) m.addedNodes.forEach((n) => n instanceof HTMLElement && (n.matches('.glass') ? scan(n.parentElement ?? n) : scan(n)))
  }).observe(document.body, { childList: true, subtree: true })
}
