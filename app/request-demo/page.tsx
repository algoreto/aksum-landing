import type { Metadata } from "next"
import { Header } from "@/components/header"
import { DemoForm } from "./demo-form"
import { getServerT } from "@/lib/i18n/server"
import { getDictionary } from "@/lib/i18n/config"

export const metadata: Metadata = {
  title: getDictionary("en").requestDemo.metaTitle,
  description: getDictionary("en").requestDemo.metaDescription,
}

export default async function RequestDemoPage() {
  const t = await getServerT()
  const r = t.requestDemo

  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--mkt-bg)" }}>
      <Header />
      <main className="flex min-h-screen flex-col lg:flex-row">
      {/* ── Left column — form ─────────────────────────────────────────────── */}
      <div className="relative flex w-full flex-col lg:w-1/2">
        <div className="relative z-10 flex flex-1 flex-col px-6 pb-10 pt-28 sm:px-10 md:px-14 lg:px-16 xl:px-20">
          {/* Heading block */}
          <div className="mb-10">
            <p
              className="mb-3 text-[11px] font-medium uppercase tracking-[0.10em]"
              style={{ color: "var(--mkt-text-muted)" }}
            >
              {r.eyebrow}
            </p>
            <h1
              className="mb-4 font-serif text-3xl font-normal leading-tight tracking-[-0.025em] md:text-4xl"
              style={{ color: "var(--mkt-text)" }}
            >
              {r.headline}
            </h1>
            <p
              className="max-w-md text-[15px] leading-relaxed tracking-[-0.011em]"
              style={{ color: "var(--mkt-text-muted)" }}
            >
              {r.body}
            </p>
          </div>

          {/* Divider */}
          <div
            aria-hidden="true"
            className="mb-10 h-px w-10"
            style={{ background: "var(--mkt-border-strong)" }}
          />

          {/* Form */}
          <div className="flex-1">
            <DemoForm />
          </div>

          {/* Footer note */}
          <p className="mt-12 text-[12px]" style={{ color: "var(--mkt-text-muted)" }}>
            {r.questions}{" "}
            <a
              href="mailto:team@aksum.ai"
              className="underline underline-offset-2 transition-opacity hover:opacity-60"
            >
              team@aksum.ai
            </a>
          </p>
        </div>
      </div>

      {/* ── Right column — statement panel ─────────────────────────────────── */}
      <div className="w-full bg-[var(--mkt-deep)] lg:sticky lg:top-0 lg:h-screen lg:w-1/2">
        <div className="flex h-full min-h-[320px] flex-col justify-end px-8 pb-10 pt-16 md:px-12 md:pb-12">
          <p className="mb-5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#f3f2ee]/60">
            [ {r.eyebrow} ]
          </p>
          <h2 className="mb-4 max-w-md font-serif text-[clamp(32px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.02em] text-[#f3f2ee]">
            {r.sideCallout.headline}
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-[#f3f2ee]/65">{r.sideCallout.body}</p>
        </div>
      </div>
    </main>
    </div>
  )
}
