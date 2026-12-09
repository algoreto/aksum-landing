"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLocale, useT } from "@/lib/i18n/locale-context"
import type { Locale } from "@/lib/i18n/config"
import { cn } from "@/lib/utils"

const LOCALES: ReadonlyArray<{ code: Locale; label: string; aria: string }> = [
  { code: "en", label: "EN", aria: "Switch to English" },
  { code: "es", label: "ES", aria: "Cambiar a Español" },
]

export function Header() {
  const t = useT()
  const { locale, setLocale } = useLocale()
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [overHero, setOverHero] = useState(isHome)
  const [open, setOpen] = useState(false)

  // The bar is glass-on-painting while the hero is behind it, paper everywhere else.
  useEffect(() => {
    if (!isHome) {
      setOverHero(false)
      return
    }
    const update = () => {
      const hero = document.getElementById("hero")
      const limit = (hero?.offsetHeight ?? window.innerHeight) - 88
      setOverHero(window.scrollY < limit)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [isHome])

  useEffect(() => setOpen(false), [pathname])

  const links = [
    { href: "/#product", label: t.header.nav.product },
    { href: "/#how", label: t.sloganFlow.eyebrow },
    { href: "/#who", label: t.header.nav.whoItsBuiltFor },
    { href: "/#faq", label: t.header.nav.faq },
  ]

  const dark = overHero && !open

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-5">
      <div
        className={cn(
          "rounded-[10px] border backdrop-blur-[14px] transition-colors duration-500",
          dark
            ? "border-white/15 bg-[rgba(20,22,24,0.38)] text-white"
            : "border-[var(--mkt-border)] bg-[rgba(243,242,238,0.86)] text-[var(--mkt-text)]",
        )}
      >
        <div className="flex items-center justify-between gap-4 py-2.5 pl-5 pr-2.5">
          <Link href="/" aria-label="Aksum" className="flex shrink-0 items-center">
            <Image
              src={dark ? "/aksum-white.png" : "/aksum-black.png"}
              alt="Aksum"
              width={612}
              height={137}
              priority
              className="h-[18px] w-auto"
            />
          </Link>

          <nav className="hidden items-center gap-8 font-mono text-[12px] font-medium uppercase tracking-[0.08em] lg:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="transition-opacity hover:opacity-60">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em]">
            <div role="group" aria-label={t.locale.label} className="hidden items-center sm:flex">
              {LOCALES.map((opt, i) => (
                <span key={opt.code} className="flex items-center">
                  {i > 0 && <span aria-hidden="true" className="opacity-40">/</span>}
                  <button
                    type="button"
                    onClick={() => setLocale(opt.code)}
                    aria-label={opt.aria}
                    aria-pressed={locale === opt.code}
                    className={cn(
                      "min-h-10 px-2 uppercase tracking-[0.08em] transition-opacity",
                      locale === opt.code ? "opacity-100" : "opacity-50 hover:opacity-80",
                    )}
                  >
                    {opt.label}
                  </button>
                </span>
              ))}
            </div>
            <Link
              href="/request-demo"
              className={cn(
                "inline-flex min-h-10 items-center rounded-[5px] px-4 transition-colors duration-500 hover:opacity-85",
                dark ? "bg-white text-[var(--mkt-text)]" : "bg-[var(--mkt-text)] text-[var(--mkt-bg)]",
              )}
            >
              {t.header.cta}
            </Link>
            <button
              type="button"
              className="inline-flex min-h-10 items-center px-3 uppercase tracking-[0.08em] lg:hidden"
              aria-expanded={open}
              aria-label={open ? t.header.mobile.close : t.header.mobile.open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "×" : "≡"}
            </button>
          </div>
        </div>

        {open && (
          <nav className="flex flex-col border-t border-[var(--mkt-border)] px-5 pb-4 pt-2 font-mono text-[13px] font-medium uppercase tracking-[0.08em] lg:hidden">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--mkt-border)] py-4"
              >
                {l.label}
              </Link>
            ))}
            <div className="flex items-center gap-1 pt-3 sm:hidden">
              {LOCALES.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  aria-pressed={locale === opt.code}
                  className={cn("min-h-11 pr-4 uppercase", locale === opt.code ? "opacity-100" : "opacity-50")}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
