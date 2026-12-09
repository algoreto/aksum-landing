import { T, type Tone, disc, dots, f, kit, sortDepth } from "./iso-kit"

// Hero concept A: the place the knowledge comes from, drawn in the same
// isometric language as the map. A port city in an emerging market, with an
// interview happening at each landmark and travelling to Aksum in the middle.

const U = 44
const C = Math.cos(Math.PI / 6)
const s = kit(U)
const { box, top, left, right, ext, logo, P, ps } = s
const WATER: Tone = { t: "#CFE3DE", l: "#8DB8B1", r: "#A6CBC5" }
const HQ: [number, number] = [7.5, 4.5]

type Item = [number, string, string?]

function windows(w: number, h: number, color: string) {
  let q = ""
  const cols = Math.max(2, Math.round(w / 0.27))
  const cw = (w - 0.2) / cols
  for (let i = 0; i < Math.floor((h - 0.15) / 0.3); i++)
    for (let j = 0; j < cols; j++)
      q += `<rect x="${f(0.1 + j * cw + 0.03)}" y="${f(0.15 + i * 0.3)}" width="${f(cw - 0.06)}" height=".17" fill="${color}" opacity="${(i + j) % 3 ? 0.85 : 0.3}" stroke="none"/>`
  return q
}

function tower(x: number, y: number, w: number, h: number, roof: Tone): string {
  return (
    box(x - w / 2 - 0.12, y - w / 2 - 0.12, 0, w + 0.24, w + 0.24, 0.08, T.stone) +
    box(x - w / 2, y - w / 2, 0.08, w, w, h, T.stone) +
    left(x - w / 2, y + w / 2, h + 0.08, windows(w, h, roof.r)) +
    right(x + w / 2, y + w / 2, h + 0.08, windows(w, h, roof.r)) +
    box(x - w / 2 - 0.04, y - w / 2 - 0.04, h + 0.08, w + 0.08, w + 0.08, 0.1, roof)
  )
}

function ministry(x: number, y: number): string {
  const col = (n: number) => Array.from({ length: n }, (_, i) => `<rect x="${0.12 + i * 0.3}" y=".06" width=".1" height=".66" fill="#FCFBF8"/>`).join("")
  return (
    box(x - 0.9, y - 0.75, 0, 1.8, 1.5, 0.12, T.stone) +
    box(x - 0.75, y - 0.6, 0.12, 1.5, 1.2, 0.8, T.ground) +
    left(x - 0.75, y + 0.6, 0.92, col(5)) +
    right(x + 0.75, y + 0.6, 0.92, col(4)) +
    box(x - 0.85, y - 0.7, 0.92, 1.7, 1.4, 0.14, T.slate) +
    box(x - 0.6, y - 0.45, 1.06, 1.2, 0.9, 0.12, T.slate)
  )
}

function tree(x: number, y: number): Item {
  const [bx, by] = P(x, y, 0)
  const [tx, ty] = P(x, y, 0.55)
  return [x + y, `<path d="M${f(bx)} ${f(by)} L${f(tx)} ${f(ty)}"/><circle cx="${f(tx)}" cy="${f(ty - 4)}" r="${0.2 * U}" fill="#3A8468"/>`]
}

/** A floating "interview happening here" pin and the token it sends to Aksum. */
function pin(x: number, y: number, z: number, color: string, i: number): string {
  const [ax, ay] = P(x, y, z)
  const [px, py] = P(x, y, z + 0.9)
  const [hx, hy] = P(HQ[0], HQ[1], 1.5)
  const mx = (px + hx) / 2
  const my = Math.min(py, hy) - 70
  return (
    `<circle class="pk" r="4.5" fill="${color}"><animateMotion dur="4.2s" begin="-${f(i * 0.84)}s" repeatCount="indefinite" path="M${f(px)} ${f(py)} Q${f(mx)} ${f(my)} ${f(hx)} ${f(hy)}"/></circle>` +
    `<g class="bob" style="animation-delay:${-i * 0.7}s"><path class="leader" d="M${f(ax)} ${f(ay)} L${f(px)} ${f(py + 12)}"/>` +
    `<circle cx="${f(px)}" cy="${f(py)}" r="13" fill="#fff"/>` +
    `<path transform="translate(${f(px - 8)} ${f(py - 8)})" d="M6 4v3a2 2 0 004 0V4a2 2 0 00-4 0M4 8a4 4 0 008 0M8 12v2" fill="none" stroke="${color}" stroke-width="1.5"/></g>`
  )
}

export function buildCity(): string {
  const o: Item[] = []
  const ground =
    dots("dCity", "#A9A69B") +
    box(0, 8, -0.4, 14, 3, 0.25, WATER) +
    top(0, 8, -0.15, [0, 1, 2, 3, 4, 5, 6].map((i) => `<rect class="wave" style="animation-delay:${-i * 0.6}s" x="${0.8 + ((i * 3.7) % 12)}" y="${0.5 + ((i * 1.3) % 2.2)}" width=".9" height=".05" rx=".025" fill="#fff" stroke="none"/>`).join("")) +
    box(0, 0, -0.4, 14, 8, 0.4, T.ground) +
    top(0, 0, 0, `<rect width="14" height="8" fill="url(#dCity)" stroke="none"/>`)

  const stops: [number, number][] = [[7.5, 1.7], [11, 2.2], [11.4, 6], [4, 7], [2.2, 2.2]]
  const roads = stops.map(([x, y]) => `<path class="route thin" d="M${ps(HQ[0], HQ[1])} L${ps(x, HQ[1])} L${ps(x, y)}"/>`).join("")

  // Aksum in the middle
  const slits = [0, 1, 2, 3].map((i) => `<rect x=".2" y="${0.16 + i * 0.2}" width="1.7" height=".07" rx=".035" fill="#0A1D18" stroke="rgba(243,242,238,.25)"/><circle cx="1.75" cy="${0.195 + i * 0.2}" r=".03" fill="#EDBE72" stroke="none" class="blink" style="animation-delay:${-i * 0.5}s"/>`).join("")
  o.push([
    HQ[0] + HQ[1] + 1.2,
    top(HQ[0], HQ[1], 0.01, `<g class="pulse"><circle r="1.7" fill="none" stroke="#1E5A45"/></g>`) +
      box(6.2, 3.2, 0, 2.6, 2.6, 0.2, T.stone) +
      box(6.45, 3.45, 0.2, 2.1, 2.1, 1, T.deep) +
      left(6.45, 5.55, 1.2, slits) +
      right(8.55, 5.55, 1.2, slits) +
      box(6.55, 3.55, 1.2, 1.9, 1.9, 0.14, T.green) +
      logo(6.7, 4.32, 1.34, 1.6),
  ])

  // business district
  o.push([8.7, tower(7.5, 1.3, 0.9, 3, T.green)], [7.4, tower(6, 1.2, 0.8, 1.9, T.ochre)], [10.3, tower(9, 1.2, 0.8, 2.3, T.green)])
  o.push([13.8, ministry(11.2, 2.2)])
  // forum pavilion with its flag
  o.push([
    18.4,
    box(10.5, 5.3, 0, 2, 1.6, 0.5, T.stone) +
      left(10.5, 6.9, 0.5, `<rect x=".2" y=".12" width="1.6" height=".28" fill="#8A5FA0" opacity=".85" stroke="none"/>`) +
      box(10.4, 5.2, 0.5, 2.2, 1.8, 0.12, T.plum) +
      box(11.4, 6, 0.62, 0.07, 0.07, 1.1, T.stone) +
      `<g class="flag">${left(11.47, 6.04, 1.72, `<path d="M0 0H.7L.55 .22 .7 .44H0z" fill="${T.plum.r}"/>`)}</g>`,
  ])
  // energy: storage tanks
  ;[[1.7, 1.6], [2.9, 1.5], [2.3, 2.8]].forEach(([x, y]) => o.push([x + y + 0.5, ext(x, y, 0, 0.9, disc(0.5), T.stone) + ext(x, y, 0.9, 0.08, disc(0.42), T.teal)]))

  // port: quay, containers, gantry crane, ship
  const tones = [T.clay, T.ochre, T.green, T.slate]
  let cont = box(0.8, 7.2, 0, 8.4, 0.8, 0.12, T.stone)
  for (let i = 0; i < 6; i++) for (let l = 0; l < 1 + ((i * 2) % 3); l++) cont += box(1.2 + i * 0.66, 6, l * 0.3, 0.58, 1.1, 0.3, tones[(i + l) % 4])
  o.push([12.2, cont])
  let ship = box(1.2, 8.8, -0.15, 4.8, 1, 0.42, T.deep)
  for (let i = 0; i < 5; i++) for (let l = 0; l < 1 + (i % 2); l++) ship += box(1.5 + i * 0.66, 8.95, 0.27 + l * 0.28, 0.6, 0.7, 0.28, tones[(i + l + 1) % 4])
  ship += box(5, 8.95, 0.27, 0.7, 0.7, 0.8, T.stone) + left(5, 9.65, 1.07, `<rect x=".08" y=".1" width=".54" height=".14" fill="#1E5A45" stroke="none"/>`)
  o.push([15.5, ship, "ship"])
  const leg = (x: number, y: number) => box(x, y, 0.12, 0.13, 0.13, 2.3, T.green)
  o.push([
    16.2,
    leg(6.6, 7.25) + leg(7.5, 7.25) + leg(6.6, 7.8) + leg(7.5, 7.8) +
      box(6.55, 7.2, 2.42, 1.13, 0.78, 0.16, T.green) +
      box(6.95, 5.8, 2.6, 0.3, 4.4, 0.16, T.green) +
      `<g class="trolley"><path d="M${ps(7.1, 7.6, 2.6)} L${ps(7.1, 7.6, 1.75)}"/>${box(6.9, 7.4, 2.42, 0.4, 0.4, 0.18, T.ochre)}${box(6.8, 7.3, 1.45, 0.6, 0.6, 0.3, T.clay)}</g>`,
  ])

  ;[[1.2, 5.2], [2.2, 5.2], [3.2, 5.2], [4.2, 5.2], [9.6, 7.3], [10.4, 7.3], [12.9, 3.8], [13.1, 1], [4.6, 1.4], [4.9, 3.2], [12.9, 7.2]].forEach(([x, y]) => o.push(tree(x, y)))

  const pins =
    pin(7.5, 1.3, 3.2, "#1E5A45", 0) + pin(11.2, 2.2, 1.3, "#5B6FA8", 1) + pin(11.4, 6.1, 1.8, "#8A5FA0", 2) + pin(3.2, 6.5, 1, "#C66B44", 3) + pin(2.3, 2.2, 1, "#3E8E8A", 4)
  const birds = [0, 1, 2].map((i) => `<g class="bird" style="animation-delay:${-i * 7}s"><path d="M${-300 + i * 40} ${-20 + i * 26} q5 -6 9 0 q4 -6 9 0" fill="none"/></g>`).join("")
  return ground + roads + sortDepth(o) + pins + birds
}

/** Screen offsets (px, in viewBox units) for the CSS loops that slide along a grid axis. */
export const CITY_MOTION = { trolleyX: -C * U * 1.9, trolleyY: 0.5 * U * 1.9, shipX: C * U * 2.2, shipY: 0.5 * U * 2.2 }
