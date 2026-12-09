"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "framer-motion"
import { ENTITY_TYPES, buildMap } from "@/lib/iso-map"
import { useT } from "@/lib/i18n/locale-context"
import { cn } from "@/lib/utils"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

// Desktop shows the full map with its cards; phones get the plate alone (the
// cards would be unreadable) and the entity types as a legend underneath.
const MAP_FULL = buildMap("f", true)
const MAP_BARE = buildMap("b", false)
const STEP_MS = 4200

export function SystemScene() {
  const t = useT()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: "-20% 0px" })
  const [step, setStep] = useState(1)
  const [tick, setTick] = useState(0)
  const [lead, accent] = t.home.split.system
  const phases = t.sloganFlow.phases

  // The scene tells itself: capture → connect → retrieve → activate, on a loop
  // while it is on screen. Picking a step restarts the clock from there.
  useEffect(() => {
    if (reduce || !inView) return
    const id = setInterval(() => setStep((s) => (s + 1) % 4), STEP_MS)
    return () => clearInterval(id)
  }, [reduce, inView, tick])

  useEffect(() => {
    if (!reduce && inView) setStep(0)
  }, [reduce, inView])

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

        <div ref={ref} className="flex flex-col gap-6" data-step={step + 1}>
          <svg
            viewBox="-538 -367 1108 705"
            className="iso-scene iso-map hidden h-auto w-full md:block"
            role="img"
            aria-label={phases.map((p) => p.label).join(", ")}
            dangerouslySetInnerHTML={{ __html: MAP_FULL }}
          />
          <svg
            viewBox="-372 -262 744 500"
            className="iso-scene iso-map block h-auto w-full md:hidden"
            aria-hidden
            dangerouslySetInnerHTML={{ __html: MAP_BARE }}
          />

          <ul className="flex flex-wrap gap-x-4 gap-y-2 md:hidden">
            {ENTITY_TYPES.map((e) => (
              <li key={e.key} className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
                <span className="size-2.5 rounded-[3px]" style={{ background: e.color }} />
                {e.label}
              </li>
            ))}
          </ul>

          <ol className="grid grid-cols-2 border-t border-[var(--mkt-border-strong)] md:grid-cols-4">
            {phases.map((phase, i) => (
              <li key={phase.label}>
                <button
                  type="button"
                  onClick={() => {
                    setStep(i)
                    setTick((n) => n + 1)
                  }}
                  aria-current={step === i ? "step" : undefined}
                  className={cn(
                    "-mt-px flex h-full w-full cursor-pointer flex-col gap-1.5 border-t-2 border-transparent py-4 pr-5 text-left transition-[opacity,border-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mkt-accent)]",
                    step === i ? "border-[var(--mkt-accent)] opacity-100" : "opacity-45 hover:opacity-80",
                  )}
                >
                  <span className="flex items-baseline gap-2.5 text-[17px] font-medium">
                    <span className="font-mono text-[12px] tracking-[0.08em] text-[var(--mkt-accent)]">0{i + 1}</span>
                    {phase.label}
                  </span>
                  <span className="text-[14px] leading-[1.5] text-[var(--mkt-text-muted)]">{phase.description}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
