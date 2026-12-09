"use client"

import { useT } from "@/lib/i18n/locale-context"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

export function Audiences() {
  const t = useT()
  const [lead, accent] = t.home.split.who
  return (
    <section id="who" className={`scroll-mt-24 py-[clamp(72px,9vw,130px)] ${GUTTER}`}>
      <div className={`${SHELL} flex flex-col gap-9`}>
        <Reveal className="flex flex-col gap-5">
          <Eyebrow>{t.useCases.eyebrow}</Eyebrow>
          <SplitTitle lead={lead} accent={accent} />
        </Reveal>
        <ul className="border-b border-[var(--mkt-border-strong)]">
          {t.useCases.summary.map((row, i) => (
            <li key={row.audience}>
              <Reveal
                delay={i * 0.05}
                className="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-[var(--mkt-border-strong)] py-5"
              >
                <span className="w-12 shrink-0 font-mono text-[12px] font-medium tracking-[0.08em] text-[var(--mkt-accent)]">
                  0{i + 1}
                </span>
                <span className="min-w-[220px] flex-1 font-serif text-[clamp(24px,2.6vw,36px)] leading-[1.1] tracking-[-0.015em]">
                  {row.audience}
                </span>
                <span className="min-w-[260px] flex-1 text-[17px] text-[var(--mkt-text-muted)]">{row.short}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
