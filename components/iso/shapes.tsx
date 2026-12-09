import { boxFaces, capFaces } from "@/lib/iso"

export type Tone = "stone" | "paper" | "green" | "ground"

const TONES: Record<Tone, { top: string; left: string; right: string; stroke: string }> = {
  stone: { top: "#FBFAF6", left: "#E9E6DC", right: "#DAD6CA", stroke: "#8F8C80" },
  paper: { top: "#FFFFFF", left: "#F1EFE8", right: "#E6E3D9", stroke: "#A9A69A" },
  green: { top: "#3F8C72", left: "#1E5A45", right: "#174838", stroke: "#0F2A24" },
  ground: { top: "#F7F6F1", left: "#E4E1D7", right: "#D6D2C6", stroke: "#B9B6AA" },
}

const STROKE = {
  strokeWidth: 1.1,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
  vectorEffect: "non-scaling-stroke" as const,
}

interface BoxProps {
  x: number
  y: number
  z?: number
  w: number
  d: number
  h: number
  unit: number
  tone?: Tone
  inset?: number
}

export function IsoBox({ x, y, z = 0, w, d, h, unit, tone = "stone", inset = 0 }: BoxProps) {
  const f = boxFaces(x, y, z, w, d, h, unit, inset)
  const t = TONES[tone]
  return (
    <g stroke={t.stroke} {...STROKE}>
      <polygon points={f.left} fill={t.left} />
      <polygon points={f.right} fill={t.right} />
      <polygon points={f.top} fill={t.top} />
    </g>
  )
}

interface StelaProps {
  x: number
  y: number
  z?: number
  /** side of the shaft at its base */
  s: number
  h: number
  unit: number
  capTone?: Tone
  tone?: Tone
}

/** A tapered obelisk with a pyramid cap: the Aksum stela, reduced to three faces. */
export function IsoStela({ x, y, z = 0, s, h, unit, tone = "stone", capTone = "green" }: StelaProps) {
  const inset = s * 0.16
  const capH = s * 0.7
  const top = s - inset * 2
  const cap = capFaces(x + inset, y + inset, z + h, top, capH, unit)
  const c = TONES[capTone]
  return (
    <g>
      <IsoBox x={x} y={y} z={z} w={s} d={s} h={h} unit={unit} tone={tone} inset={inset} />
      <g stroke={c.stroke} {...STROKE}>
        <polygon points={cap.left} fill={c.left} />
        <polygon points={cap.right} fill={c.right} />
      </g>
    </g>
  )
}
