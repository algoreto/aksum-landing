"use client"

import { useReducedMotion } from "framer-motion"
import { IsoBox, IsoStela } from "@/components/iso/shapes"
import { iso, pathD, type P2 } from "@/lib/iso"
import { useT } from "@/lib/i18n/locale-context"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

// The plateau: a 14 × 10 grid drawn in isometric projection. Everything on it
// is generated from grid coordinates, so pieces can be moved by editing numbers.
const U = 34
const GRID_W = 14
const GRID_D = 10
const VB = { x: -370, y: -160, w: 850, h: 660 }

const g = (x: number, y: number, z = 0): P2 => iso(x, y, z, U)
const line = (a: P2, b: P2) => ({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] })

// Ground routes the knowledge travels along: sources → stela → index → output.
const ROUTES: P2[][] = [
  [g(3.9, 7.3), g(6.5, 7.3), g(6.5, 6.1)],
  [g(8.1, 4.5), g(10.9, 4.5), g(10.9, 6.1)],
  [g(12.7, 6.5), g(13.3, 6.5), g(13.3, 3.2)],
]

// Small stelae around the main one: people, companies and topics it links.
const SATELLITES = [
  { x: 4.0, y: 2.0, h: 1.5 },
  { x: 8.8, y: 2.2, h: 1.9 },
  { x: 3.6, y: 5.4, h: 1.2 },
]
const HUB: P2 = g(6.5, 4.5)

// Where each label card hangs, in viewBox units: [anchor on the scene, card point].
const CARDS: { anchor: P2; at: P2; below: boolean }[] = [
  { anchor: g(2.6, 7.6, 0.2), at: [-250, 318], below: true },
  { anchor: g(6.5, 4.5, 6.4), at: [59, -86], below: false },
  { anchor: g(11.3, 7.0, 0.1), at: [232, 420], below: true },
  { anchor: g(12.6, 2.2, 1.3), at: [352, 60], below: false },
]

function Packet({ route, delay }: { route: P2[]; delay: number }) {
  const s = 0.26
  return (
    <g>
      <animateMotion dur="5.4s" begin={`${delay}s`} repeatCount="indefinite" path={pathD(route)} />
      <g transform={`translate(${-iso(s / 2, s / 2, 0, U)[0]} ${-iso(s / 2, s / 2, 0, U)[1]})`}>
        <IsoBox x={0} y={0} z={0.05} w={s} d={s} h={s} unit={U} tone="green" />
      </g>
    </g>
  )
}

function Scene({ animate }: { animate: boolean }) {
  const gridLines = []
  for (let i = 0; i <= GRID_W; i++) gridLines.push(line(g(i, 0), g(i, GRID_D)))
  for (let j = 0; j <= GRID_D; j++) gridLines.push(line(g(0, j), g(GRID_W, j)))

  return (
    <svg
      viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
      className="block h-auto w-full max-md:-my-[9%] max-md:scale-[1.17]"
      role="img"
      aria-label="Capture, connect, retrieve, activate"
    >
      {/* plateau */}
      <IsoBox x={0} y={0} z={-0.4} w={GRID_W} d={GRID_D} h={0.4} unit={U} tone="ground" />
      <g stroke="#DDDACF" strokeWidth={1} vectorEffect="non-scaling-stroke">
        {gridLines.map((l, i) => (
          <line key={i} {...l} />
        ))}
      </g>

      {/* links from the hub to what it connects */}
      <g stroke="#1E5A45" strokeWidth={1.2} strokeDasharray="3 5" strokeLinecap="round" opacity={0.55}>
        {SATELLITES.map((s, i) => (
          <line key={i} {...line(HUB, g(s.x + 0.25, s.y + 0.25))} className={animate ? "iso-dash" : undefined} />
        ))}
      </g>

      {/* routes */}
      <g fill="none" stroke="#8F8C80" strokeWidth={1.2} strokeDasharray="2 6" strokeLinecap="round">
        {ROUTES.map((r, i) => (
          <path key={i} d={pathD(r)} />
        ))}
      </g>
      {animate &&
        ROUTES.flatMap((r, i) => [
          <Packet key={`${i}a`} route={r} delay={i * 1.1} />,
          <Packet key={`${i}b`} route={r} delay={i * 1.1 + 2.7} />,
        ])}

      {/* back row first so nearer pieces overlap it */}
      {SATELLITES.slice(0, 2).map((s, i) => (
        <IsoStela key={i} x={s.x} y={s.y} s={0.5} h={s.h} unit={U} capTone="stone" />
      ))}

      {/* 04 · output: finished pages on a plinth */}
      <IsoBox x={11.6} y={1.5} z={0} w={2} d={1.5} h={0.22} unit={U} />
      <IsoBox x={11.7} y={1.6} z={0.36} w={1.8} d={1.3} h={0.07} unit={U} tone="paper" />
      <IsoBox x={11.9} y={1.8} z={0.66} w={1.8} d={1.3} h={0.07} unit={U} tone="paper" />
      <g className={animate ? "iso-bob" : undefined}>
        <IsoBox x={12.1} y={2.0} z={0.98} w={1.8} d={1.3} h={0.07} unit={U} tone="paper" />
        <IsoBox x={13.2} y={2.2} z={1.05} w={0.45} d={0.32} h={0.1} unit={U} tone="green" />
      </g>

      {/* 02 · the stela: everything is linked here */}
      <IsoBox x={5} y={3} z={0} w={3} d={3} h={0.25} unit={U} />
      <IsoBox x={5.4} y={3.4} z={0.25} w={2.2} d={2.2} h={0.25} unit={U} />
      <IsoStela x={5.9} y={3.9} z={0.5} s={1.2} h={5} unit={U} />

      <IsoStela x={SATELLITES[2].x} y={SATELLITES[2].y} s={0.5} h={SATELLITES[2].h} unit={U} capTone="stone" />

      {/* 03 · index: the right block comes up when asked */}
      {[0, 1, 2, 3].map((i) =>
        i === 2 ? (
          <g key={i} className={animate ? "iso-bob" : undefined}>
            <IsoBox x={9.7 + i * 0.75} y={6.2} z={0.35} w={0.6} d={0.6} h={0.6} unit={U} tone="green" />
          </g>
        ) : (
          <IsoBox key={i} x={9.7 + i * 0.75} y={6.2} z={0} w={0.6} d={0.6} h={0.6} unit={U} />
        ),
      )}

      {/* 01 · sources: documents landing on the stack */}
      {[0, 1, 2].map((i) => (
        <IsoBox key={i} x={1.5 + i * 0.1} y={6.5 - i * 0.08} z={i * 0.24} w={2.3} d={1.6} h={0.18} unit={U} tone="paper" />
      ))}
      <g className={animate ? "iso-drop" : undefined}>
        <IsoBox x={1.8} y={6.26} z={0.72} w={2.3} d={1.6} h={0.18} unit={U} tone="paper" />
      </g>

      {/* leader lines to the cards (desktop only, the cards are HTML) */}
      <g className="hidden md:block" stroke="#8F8C80" strokeWidth={1} strokeDasharray="1.5 4" strokeLinecap="round">
        {CARDS.map((c, i) => (
          <g key={i}>
            <line {...line(c.anchor, c.at)} />
            <circle cx={c.anchor[0]} cy={c.anchor[1]} r={2.6} fill="#F3F2EE" strokeDasharray="none" />
          </g>
        ))}
      </g>
    </svg>
  )
}

export function SystemScene() {
  const t = useT()
  const reduce = useReducedMotion()
  const [lead, accent] = t.home.split.system
  const phases = t.sloganFlow.phases

  return (
    <section id="how" className={`scroll-mt-24 bg-[var(--mkt-band)] py-[clamp(72px,9vw,120px)] ${GUTTER}`}>
      <div className={`${SHELL} flex flex-col gap-10`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="flex flex-col gap-5">
            <Eyebrow>{t.sloganFlow.eyebrow}</Eyebrow>
            <SplitTitle lead={lead} accent={accent} className="max-w-[640px]" />
          </div>
          <p className="max-w-[460px] text-pretty text-[17px] leading-[1.5] text-[var(--mkt-text-muted)]">
            {t.knowledgeGraph.description}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative max-md:overflow-hidden">
            <Scene animate={!reduce} />
            {phases.map((phase, i) => {
              const c = CARDS[i]
              return (
                <div
                  key={phase.label}
                  className="absolute hidden w-[248px] flex-col gap-1.5 rounded-[8px] border border-[var(--mkt-border-strong)] bg-white px-4 py-3.5 shadow-[0_14px_34px_-18px_rgba(21,21,19,0.45)] md:flex"
                  style={{
                    left: `${((c.at[0] - VB.x) / VB.w) * 100}%`,
                    top: `${((c.at[1] - VB.y) / VB.h) * 100}%`,
                    transform: `translate(-50%, ${c.below ? "0" : "-100%"})`,
                  }}
                >
                  <p className="flex items-baseline gap-2.5 text-[16px] font-medium leading-tight">
                    <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--mkt-accent)]">0{i + 1}</span>
                    {phase.label}
                  </p>
                  <p className="text-[13px] leading-[1.45] text-[var(--mkt-text-muted)]">{phase.description}</p>
                </div>
              )
            })}
          </div>
        </Reveal>

        {/* On phones the cards become a list under the scene */}
        <ol className="grid gap-x-8 border-b border-[var(--mkt-border-strong)] sm:grid-cols-2 md:hidden">
          {phases.map((phase, i) => (
            <li key={phase.label} className="flex flex-col gap-1.5 border-t border-[var(--mkt-border-strong)] py-4">
              <p className="flex items-baseline gap-2.5 text-[17px] font-medium">
                <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--mkt-accent)]">0{i + 1}</span>
                {phase.label}
              </p>
              <p className="text-[15px] leading-[1.5] text-[var(--mkt-text-muted)]">{phase.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
