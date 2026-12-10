"use client"

import { buildPillar } from "@/lib/iso-pillars"
import { useT } from "@/lib/i18n/locale-context"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

const GLYPHS = [0, 1, 2].map(buildPillar)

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
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <article className="flex h-full flex-col gap-5">
                  <div className="overflow-hidden rounded-[8px] border border-[var(--mkt-border-strong)] bg-[var(--mkt-band-alt)]">
                    <svg
                      viewBox="-165 -128 330 244"
                      width={330}
                      height={244}
                      className="iso-scene block h-auto w-full max-w-full"
                      role="img"
                      aria-label={t.home.pillarLabels[i]}
                      dangerouslySetInnerHTML={{ __html: GLYPHS[i] }}
                    />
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
                        className="flex items-center gap-3 border-t border-[var(--mkt-border-strong)] py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.06em]"
                      >
                        <i aria-hidden="true" className="block size-[7px] shrink-0 bg-[var(--mkt-accent)]" />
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
