// Isometric helpers for the code-drawn illustrations.
// Grid units in, SVG user units out. x runs down-right, y runs down-left, z is up.

export type P2 = readonly [number, number]

const COS = Math.cos(Math.PI / 6)
const SIN = 0.5

export function iso(x: number, y: number, z = 0, unit = 1): P2 {
  return [(x - y) * COS * unit, (x + y) * SIN * unit - z * unit]
}

export function points(list: readonly P2[]): string {
  return list.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" ")
}

export function pathD(list: readonly P2[]): string {
  return list.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join(" ")
}

export interface Faces {
  top: string
  left: string
  right: string
}

/** Three visible faces of an axis-aligned box. `inset` tapers the top (obelisk shaft). */
export function boxFaces(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  unit: number,
  inset = 0,
): Faces {
  const p = (px: number, py: number, pz: number) => iso(px, py, pz, unit)
  const i = inset
  const zt = z + h
  return {
    top: points([p(x + i, y + i, zt), p(x + w - i, y + i, zt), p(x + w - i, y + d - i, zt), p(x + i, y + d - i, zt)]),
    left: points([p(x + i, y + d - i, zt), p(x + w - i, y + d - i, zt), p(x + w, y + d, z), p(x, y + d, z)]),
    right: points([p(x + w - i, y + i, zt), p(x + w - i, y + d - i, zt), p(x + w, y + d, z), p(x + w, y, z)]),
  }
}

/** Two visible faces of a pyramid cap sitting on a square of side `s`. */
export function capFaces(x: number, y: number, z: number, s: number, h: number, unit: number) {
  const p = (px: number, py: number, pz: number) => iso(px, py, pz, unit)
  const apex = p(x + s / 2, y + s / 2, z + h)
  return {
    left: points([p(x, y + s, z), p(x + s, y + s, z), apex]),
    right: points([p(x + s, y, z), p(x + s, y + s, z), apex]),
    back: points([p(x, y, z), p(x + s, y, z), p(x + s, y + s, z), p(x, y + s, z)]),
  }
}
