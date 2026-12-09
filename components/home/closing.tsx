"use client"

import Image from "next/image"
import Link from "next/link"
import { useT } from "@/lib/i18n/locale-context"
import { GUTTER, Reveal } from "./primitives"

export function SiteFooter() {
  const t = useT()
  const nav = [
    { href: "/contact", label: t.ctaFooter.nav.contact },
    { href: "/privacy-policy", label: t.ctaFooter.nav.privacy },
    { href: "/cookies", label: t.ctaFooter.nav.cookies },
    { href: "/terms-of-use", label: t.ctaFooter.nav.terms },
  ]
  return (
    <footer className="flex flex-col gap-2 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text-muted)]">
        <span>{t.ctaFooter.copyright}</span>
        <nav className="flex flex-wrap gap-x-6 gap-y-1">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="py-2 transition-colors hover:text-[var(--mkt-text)]">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="https://algoreto.com"
          target="_blank"
          rel="noopener noreferrer"
          className="py-2 text-[var(--mkt-text)] transition-opacity hover:opacity-60"
        >
          {t.home.madeBy} algoreto
        </a>
      </div>
      <div
        aria-hidden="true"
        className="-mb-[0.09em] select-none text-center font-serif text-[clamp(120px,27vw,400px)] leading-[0.74] tracking-[-0.05em] text-[#e2dfd4]"
      >
        Aksum
      </div>
    </footer>
  )
}

export function Closing() {
  const t = useT()
  const [lead, accent] = t.home.split.cta
  return (
    <section id="close" className={`flex flex-col gap-9 ${GUTTER}`}>
      <Reveal>
        <div className="relative flex min-h-[560px] flex-col items-center justify-center gap-8 overflow-hidden rounded-[8px] bg-[#3a3f48] px-5 py-12 text-center text-white">
          <Image src="/highlands-valley.jpg" alt="" fill sizes="100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-[rgba(14,18,22,0.38)]" />
          <h2 className="relative max-w-[900px] text-balance font-serif text-[clamp(36px,5vw,76px)] font-normal leading-[1.03] tracking-[-0.02em]">
            {lead} <span className="text-white/70">{accent}</span>
          </h2>
          <Link
            href="/request-demo"
            className="relative inline-flex min-h-12 items-center rounded-[5px] bg-white px-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text)] transition-opacity hover:opacity-85"
          >
            {t.ctaFooter.cta}
          </Link>
        </div>
      </Reveal>
      <SiteFooter />
    </section>
  )
}
