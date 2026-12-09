"use client"

import { IsoBox, IsoStela } from "@/components/iso/shapes"
import { useT } from "@/lib/i18n/locale-context"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

const U = 24

function Plinth() {
  return <IsoBox x={-2.4} y={-2.4} z={-0.3} w={4.8} d={4.8} h={0.3} unit={U} tone="ground" />
}

/** Capture: documents landing on the stack, one after another. */
function CaptureGlyph() {
  return (
    <>
      <Plinth />
      {[0, 1, 2].map((i) => (
        <IsoBox key={i} x={-1.3 + i * 0.12} y={-0.9 - i * 0.1} z={i * 0.26} w={2.6} d={1.8} h={0.2} unit={U} tone="paper" />
      ))}
      <g className="iso-drop">
        <IsoBox x={-0.94} y={-1.2} z={0.78} w={2.6} d={1.8} h={0.2} unit={U} tone="green" />
      </g>
    </>
  )
}

/** Prepare: the stela with the brief for the next meeting laid out in front of it. */
function PrepareGlyph() {
  return (
    <>
      <Plinth />
      <IsoStela x={-1.7} y={-1.7} s={1.3} h={3.4} unit={U} />
      <IsoBox x={-0.1} y={0.2} z={0} w={2} d={1.4} h={0.1} unit={U} tone="paper" />
      <g className="iso-bob">
        <IsoBox x={0.2} y={0.5} z={0.45} w={0.6} d={0.6} h={0.6} unit={U} tone="green" />
      </g>
    </>
  )
}

/** Activate: finished pages leaving the stack. */
function ActivateGlyph() {
  return (
    <>
      <Plinth />
      {[0, 1].map((i) => (
        <IsoBox key={i} x={-1.5} y={-1} z={i * 0.24} w={2.4} d={1.7} h={0.18} unit={U} tone="paper" />
      ))}
      <g className="iso-slide">
        <IsoBox x={-1.5} y={-1} z={0.48} w={2.4} d={1.7} h={0.18} unit={U} tone="paper" />
        <IsoBox x={0.1} y={-0.7} z={0.66} w={0.55} d={0.4} h={0.12} unit={U} tone="green" />
      </g>
    </>
  )
}

const GLYPHS = [CaptureGlyph, PrepareGlyph, ActivateGlyph]

export function Pillars() {
  const t = useT()
  const [lead, accent] = t.home.split.pillars
  const p = t.homepagePillars.pillars
  const items = [p.capture, p.prepare, p.activate]

  return (
    <section id="product" className={`scroll-mt-24 py-[clamp(72px,9vw,130px)] ${GUTTER}`}>
      <div className={`${SHELL} flex flex-col gap-14`}>
        <Reveal className="flex flex-col items-center gap-5 text-center">
          <Eyebrow>{t.homepagePillars.eyebrow}</Eyebrow>
          <SplitTitle lead={lead} accent={accent} accentClassName="text-[var(--mkt-text)]" className="text-[var(--mkt-text-faint)]" />
        </Reveal>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {items.map((item, i) => {
            const Glyph = GLYPHS[i]
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="flex h-full flex-col gap-5">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-[8px] border border-[var(--mkt-border-strong)] bg-[var(--mkt-band-alt)]">
                    <svg viewBox="-140 -138 280 210" className="h-full w-full" role="img" aria-label={t.home.pillarLabels[i]}>
                      <Glyph />
                    </svg>
                  </div>
                  <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em]">
                    0{i + 1} · {t.home.pillarLabels[i]}
                  </p>
                  <h3 className="font-serif text-[30px] font-normal leading-[1.1] tracking-[-0.015em]">
                    {item.title}. <span className="text-[var(--mkt-text-faint)]">{item.accentLine}.</span>
                  </h3>
                  <p className="text-pretty text-[16px] leading-[1.5] text-[var(--mkt-text-muted)]">{item.description}</p>
                  <ul className="mt-auto border-b border-[var(--mkt-border-strong)]">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="border-t border-[var(--mkt-border-strong)] py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em]"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
