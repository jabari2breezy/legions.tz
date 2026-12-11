/**
 * The Legions mark, described once as plain geometry (y up, roughly -1..1).
 * Shared by the SVG mark (loader, nav, menu) and the extruded WebGL mark (heroes).
 * Each blade is a lune: two quadratic curves that share their end points, so the
 * strokes taper the way the drawn logo does.
 */
export type Pt = [number, number]
export type Blade = { kind: 'blade'; id: string; a: Pt; b: Pt; outer: Pt; inner: Pt; tone: 'light' | 'deep' }
export type Disc = { kind: 'disc'; id: string; c: Pt; r: number; tone: 'light' | 'deep' }
export type Part = Blade | Disc

export const markParts: Part[] = [
  { kind: 'disc', id: 'head', c: [-0.74, 0.76], r: 0.25, tone: 'light' },
  { kind: 'blade', id: 'body', a: [-0.74, -0.32], b: [0.7, 0.66], outer: [-0.62, 1.08], inner: [-0.34, 0.44], tone: 'light' },
  { kind: 'blade', id: 'arm', a: [-0.12, 0.26], b: [0.68, 0.5], outer: [0.08, 0.7], inner: [0.2, 0.46], tone: 'deep' },
  { kind: 'disc', id: 'ball', c: [0, 0.1], r: 0.24, tone: 'light' },
  { kind: 'blade', id: 'orbit-1', a: [-0.98, -0.12], b: [0.9, 0.46], outer: [-0.3, -0.86], inner: [-0.16, -0.42], tone: 'light' },
  { kind: 'blade', id: 'orbit-2', a: [-0.62, -0.56], b: [0.98, 0.22], outer: [0.02, -1.12], inner: [0.12, -0.74], tone: 'deep' },
  { kind: 'blade', id: 'orbit-3', a: [-0.18, -0.84], b: [1.02, -0.06], outer: [0.46, -1.16], inner: [0.5, -0.9], tone: 'deep' },
]

/** SVG path data (y flipped for screen space). */
export function partPath(p: Part): string {
  const f = (q: Pt) => `${q[0].toFixed(3)} ${(-q[1]).toFixed(3)}`
  if (p.kind === 'disc') {
    const [x, y] = p.c
    return `M ${f([x - p.r, y])} A ${p.r} ${p.r} 0 1 0 ${f([x + p.r, y])} A ${p.r} ${p.r} 0 1 0 ${f([x - p.r, y])} Z`
  }
  return `M ${f(p.a)} Q ${f(p.outer)} ${f(p.b)} Q ${f(p.inner)} ${f(p.a)} Z`
}
