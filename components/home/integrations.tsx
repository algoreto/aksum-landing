"use client"

import { useT } from "@/lib/i18n/locale-context"
import { GUTTER } from "./primitives"

const TOOLS = ["HubSpot", "Google Workspace", "Salesforce", "Microsoft 365", "Slack"]

export function Integrations() {
  const t = useT()
  return (
    <section
      className={`flex flex-wrap items-center justify-between gap-x-12 gap-y-5 border-b border-[var(--mkt-border-strong)] py-7 ${GUTTER}`}
    >
      <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text-muted)]">
        [ {t.integrations.headline} ]
      </p>
      <ul className="flex flex-wrap gap-x-10 gap-y-2 font-serif text-[22px] text-[var(--mkt-text-muted)]">
        {TOOLS.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </section>
  )
}
