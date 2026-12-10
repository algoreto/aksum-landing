"use client"

import Link from "next/link"
import { useReducedMotion } from "framer-motion"
import { AlgoretoLogo } from "@/components/algoreto-logo"
import { useT } from "@/lib/i18n/locale-context"
import { PixelButton } from "@/components/pixels"
import { FxMedia } from "./fx-media"
import { GUTTER } from "./primitives"

/** "Made by" + the algoreto logo, as on the studio's other sites. */
function MadeBy({ onDark }: { onDark?: boolean }) {
  const t = useT()
  return (
    <a
      href="https://algoreto.com"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-10 items-center gap-2.5 rounded-full border px-4 transition-opacity hover:opacity-70 ${onDark ? "border-white/35" : "border-[var(--mkt-border-strong)]"}`}
    >
      <span>{t.home.madeBy}</span>
      <AlgoretoLogo className="h-[18px] w-auto" />
    </a>
  )
}

export function SiteFooter({ onDark }: { onDark?: boolean }) {
  const t = useT()
  const nav = [
    { href: "/contact", label: t.ctaFooter.nav.contact },
    { href: "/privacy-policy", label: t.ctaFooter.nav.privacy },
    { href: "/cookies", label: t.ctaFooter.nav.cookies },
    { href: "/terms-of-use", label: t.ctaFooter.nav.terms },
  ]
  return (
    <footer className="flex flex-col gap-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={onDark ? "/aksum-white.png" : "/aksum-black.png"} alt="Aksum" className="h-7 w-auto self-start" />
      <div
        className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t pt-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] ${onDark ? "border-white/30 text-white" : "border-[var(--mkt-border-strong)] text-[var(--mkt-text)]"}`}
      >
        <span>{t.ctaFooter.copyright}</span>
        <nav className="flex flex-wrap gap-x-6 gap-y-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 opacity-70 transition-opacity hover:opacity-100">
              {item.label}
            </Link>
          ))}
        </nav>
        <MadeBy onDark={onDark} />
      </div>
    </footer>
  )
}

/** The page closes the way it opens: the port again, dissolving upwards. */
export function Closing() {
  const t = useT()
  const reduce = useReducedMotion()
  const [lead, accent] = t.home.split.cta
  return (
    <section id="close" className="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-[var(--mkt-bg)] text-white">
      <FxMedia src="/hero/port.mp4" poster="/hero/port.png" fx="dissolve" edge="top" still={!!reduce} />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "linear-gradient(0deg, rgba(14,18,22,0.8) 0%, rgba(14,18,22,0.35) 40%, rgba(14,18,22,0) 62%)" }}
      />
      <div className="h-[300px]" />
      <div className="relative flex flex-col items-center gap-8 px-5 text-center">
        <h2 className="max-w-[900px] text-balance font-serif text-[clamp(36px,5vw,76px)] font-normal leading-[1.03] tracking-[-0.02em]">
          {lead} <span className="text-white/70">{accent}</span>
        </h2>
        <PixelButton
          href="/request-demo"
          hoverText="#fff"
          className="min-h-12 rounded-[5px] bg-white px-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text)]"
        >
          {t.ctaFooter.cta}
        </PixelButton>
      </div>
      <div className={`relative pb-6 pt-16 ${GUTTER}`}>
        <SiteFooter onDark />
      </div>
    </section>
  )
}
