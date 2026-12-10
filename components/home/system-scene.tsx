"use client"

import { memo, useCallback, useEffect, useRef, useState, type RefObject } from "react"
import { useInView, useReducedMotion } from "framer-motion"
import { ENTITY_TYPES, buildMap, type MapScene } from "@/lib/iso-map"
import { QUESTIONS, STEP_MS, attachMap, type Panel } from "@/lib/iso-map-engine"
import { useT } from "@/lib/i18n/locale-context"
import { cn } from "@/lib/utils"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"
import { PixelCount, PixelEdge } from "@/components/pixels"

// Desktop shows the full map with its cards and the bubble above the hub.
// Phones get the plate alone (the cards would be unreadable): the entity types
// become a legend and the bubble's content is printed under the map.
const MAP_FULL = buildMap("f", true)
const MAP_BARE = buildMap("b", false)

type Engine = ReturnType<typeof attachMap>

// The engine mutates this SVG directly, so React must never re-render it:
// a re-render would write the markup again and wipe the animation state.
const MapSvg = memo(function MapSvg({
  svgRef,
  scene,
  viewBox,
  className,
}: {
  svgRef: RefObject<SVGSVGElement | null>
  scene: MapScene
  viewBox: string
  className: string
}) {
  const [, , vw, vh] = viewBox.split(" ").map(Number)
  return <svg ref={svgRef} viewBox={viewBox} width={vw} height={vh} className={className} aria-hidden dangerouslySetInnerHTML={{ __html: scene.html }} />
})

export function SystemScene() {
  const t = useT()
  const reduce = useReducedMotion() ?? false
  const wrap = useRef<HTMLDivElement>(null)
  const full = useRef<SVGSVGElement>(null)
  const bare = useRef<SVGSVGElement>(null)
  const engines = useRef<Engine[]>([])
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const inView = useInView(wrap, { amount: 0.35, once: true })
  const [step, setStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [asked, setAsked] = useState<number | null>(null)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [lead, accent] = t.home.split.system
  const phases = t.sloganFlow.phases

  useEffect(() => {
    if (!full.current || !bare.current) return
    engines.current = [
      attachMap(full.current, MAP_FULL, { bubble: true, reduce }),
      attachMap(bare.current, MAP_BARE, { bubble: false, reduce, onPanel: setPanel, onStep: setStep }),
    ]
    return () => {
      clearTimeout(timer.current)
      engines.current.forEach((e) => e.stop())
    }
  }, [reduce])

  // The story plays once, step by step, then rests on the brief and leaves the
  // questions to the visitor. Picking a step replays from there.
  const play = useCallback((from: number) => {
    clearTimeout(timer.current)
    setAsked(null)
    setPlaying(true)
    const run = (i: number) => {
      setStep(i)
      engines.current.forEach((e) => e.go(i))
      timer.current = setTimeout(() => {
        if (i < 3) run(i + 1)
        else {
          setPlaying(false)
          setAsked(0)
        }
      }, STEP_MS[i])
    }
    run(from)
  }, [])

  const ask = (i: number) => {
    clearTimeout(timer.current)
    setPlaying(false)
    setAsked(i)
    engines.current.forEach((e) => e.ask(i))
  }

  useEffect(() => {
    if (!inView) return
    if (reduce) engines.current.forEach((e) => e.rest())
    else play(0)
  }, [inView, reduce, play])

  return (
    <section id="how" className={`relative scroll-mt-24 bg-[var(--mkt-band)] py-[clamp(72px,9vw,120px)] ${GUTTER}`}>
      <PixelEdge side="top" color="var(--mkt-band)" seed={1} />
      <PixelEdge side="bottom" color="var(--mkt-band)" seed={2} />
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

        <div ref={wrap} className="flex flex-col gap-6">
          <div role="img" aria-label={phases.map((p) => p.label).join(", ")}>
            <MapSvg svgRef={full} scene={MAP_FULL} viewBox="-538 -367 1108 705" className="iso-scene iso-map hidden h-auto w-full max-w-full md:block" />
            <MapSvg svgRef={bare} scene={MAP_BARE} viewBox="-372 -262 744 500" className="iso-scene iso-map block h-auto w-full max-w-full md:hidden" />
          </div>

          <div className="flex flex-col gap-4 md:hidden">
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {ENTITY_TYPES.map((e) => (
                <li key={e.key} className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
                  <span className="size-2.5 rounded-[3px]" style={{ background: e.color }} />
                  {e.label}
                </li>
              ))}
            </ul>
            <div
              className={cn(
                "min-h-[128px] rounded-[8px] border px-4 py-3.5 transition-[opacity,background-color,color,border-color] duration-500",
                panel ? "opacity-100" : "opacity-0",
                panel?.kind === "dark"
                  ? "border-[#0F2A24] bg-[#0F2A24] text-[#F3F2EE]"
                  : "border-[var(--mkt-border-strong)] bg-white",
              )}
              aria-live="polite"
            >
              {panel && (
                <>
                  <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.1em] opacity-60">{panel.label}</p>
                  <p className="text-[14px] leading-[1.55]">
                    {panel.rows.map((row, i) => (
                      <span key={i} className={panel.kind === "dark" ? "block" : undefined}>
                        {row.map((s, j) => (
                          <span
                            key={j}
                            className={s.k ? "font-mono text-[11px] text-[#EDBE72]" : s.c ? "font-semibold" : undefined}
                            style={s.c ? { color: s.c } : undefined}
                          >
                            {s.t}
                          </span>
                        ))}{" "}
                      </span>
                    ))}
                  </p>
                </>
              )}
            </div>
          </div>

          <ol className="grid grid-cols-2 md:grid-cols-4">
            {phases.map((phase, i) => (
              <li key={phase.label}>
                <button
                  type="button"
                  onClick={() => play(i)}
                  aria-current={step === i ? "step" : undefined}
                  className={cn(
                    "iso-step flex h-full w-full cursor-pointer flex-col gap-1.5 py-4 pr-5 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mkt-accent)]",
                    step === i ? "opacity-100" : "opacity-45 hover:opacity-80",
                  )}
                  data-state={step === null || i > step ? "todo" : i < step || !playing ? "done" : "playing"}
                  style={{ ["--dur" as string]: `${STEP_MS[i]}ms` }}
                >
                  <span className="flex flex-col gap-2 text-[17px] font-medium">
                    <PixelCount n={i + 1} total={phases.length} />
                    {phase.label}
                  </span>
                  <span className="text-[14px] leading-[1.5] text-[var(--mkt-text-muted)]">{phase.description}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-2.5">
            <p className="mr-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text-faint)]">
              {t.home.askLabel}
            </p>
            {QUESTIONS.map((q, i) => (
              <button
                key={q.q}
                type="button"
                onClick={() => ask(i)}
                aria-pressed={asked === i}
                className={cn(
                  "cursor-pointer rounded-full border border-[var(--mkt-text)] px-4 py-2.5 text-left text-[14.5px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mkt-accent)]",
                  asked === i ? "bg-[var(--mkt-text)] text-white" : "hover:bg-[var(--mkt-band-alt)]",
                )}
              >
                {q.q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
