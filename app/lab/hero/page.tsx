"use client"

// Temporary: footer proposals so Carlos can choose. Delete app/lab before merging.

import Link from "next/link"
import { useEffect, useRef, useState, type ReactNode } from "react"
import { useT } from "@/lib/i18n/locale-context"
import { FxMedia } from "@/components/home/fx-media"

const mono = "font-mono text-[12px] font-medium uppercase tracking-[0.08em]"
const VIDEO = "/hero/port.mp4"
const POSTER = "/hero/port.png"
const LOGO_RATIO = 612 / 137
const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

function Cta({ dark }: { dark?: boolean }) {
  const t = useT()
  return (
    <Link href="/request-demo" className={`relative inline-flex min-h-12 items-center rounded-[5px] px-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em] ${dark ? "bg-[#151513] text-white" : "bg-white text-[#151513]"}`}>
      {t.ctaFooter.cta}
    </Link>
  )
}

function Headline({ cls, grey }: { cls: string; grey: string }) {
  const t = useT()
  const [lead, accent] = t.home.split.cta
  return (
    <h2 className={`text-balance font-serif font-normal leading-[1.03] tracking-[-0.02em] ${cls}`}>
      {lead} <span className={grey}>{accent}</span>
    </h2>
  )
}

function Links({ cls }: { cls?: string }) {
  const t = useT()
  const nav = [t.ctaFooter.nav.contact, t.ctaFooter.nav.privacy, t.ctaFooter.nav.cookies, t.ctaFooter.nav.terms]
  return (
    <div className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-3 ${mono} ${cls ?? ""}`}>
      <span>{t.ctaFooter.copyright}</span>
      <nav className="flex flex-wrap gap-x-6 gap-y-1 opacity-70">
        {nav.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </nav>
      <span>{t.home.madeBy} algoreto</span>
    </div>
  )
}

/** A strip of squares thinning out towards one side: the reusable signature. */
function PixelEdge({ color, rows = 5, cell = 14, up, seed = 0 }: { color: string; rows?: number; cell?: number; up?: boolean; seed?: number }) {
  const cols = 160
  let d = ""
  for (let y = 0; y < rows; y++) {
    const t = up ? 1 - y / rows : (y + 1) / rows
    for (let x = 0; x < cols; x++) if (hash(x + seed, y + seed * 3) > t ** 0.8) d += `M${x} ${y}h1v1h-1z`
  }
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${cols} ${rows}`} preserveAspectRatio="xMidYMid slice" className="block w-full" style={{ height: rows * cell }} shapeRendering="crispEdges">
      <path d={d} fill={color} />
    </svg>
  )
}

/** The real logo rebuilt out of squares, with a few loose ones drifting around it. */
function PixelLogo({ color, bg, cell = 12 }: { color: string; bg: string; cell?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current!
    const ctx = cv.getContext("2d")!
    const img = new Image()
    img.src = "/aksum-black.png"
    const small = document.createElement("canvas")
    const sctx = small.getContext("2d", { willReadFrequently: true })!
    let raf = 0
    let last = 0
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (now - last < 120 || !img.complete || !img.naturalWidth) return
      last = now
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (cv.width !== w || cv.height !== h) {
        cv.width = w
        cv.height = h
      }
      const cols = Math.ceil(w / cell)
      const rows = Math.ceil(h / cell)
      const pad = 3
      const lw = cols - pad * 2
      const lh = Math.round(lw / LOGO_RATIO)
      const top = Math.round((rows - lh) / 2)
      small.width = cols
      small.height = rows
      sctx.clearRect(0, 0, cols, rows)
      sctx.drawImage(img, pad, top, lw, lh)
      const a = sctx.getImageData(0, 0, cols, rows).data
      const on = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows && a[(y * cols + x) * 4 + 3] > 110
      ctx.fillStyle = bg
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = color
      const tick = Math.floor(now / 700)
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const blink = hash(x + tick * 0.37, y - tick * 0.11)
          if (on(x, y)) {
            ctx.globalAlpha = blink > 0.97 ? 0.35 : 1
            ctx.fillRect(x * cell, y * cell, cell - 1, cell - 1)
          } else if ((on(x - 2, y) || on(x + 2, y) || on(x, y - 2) || on(x, y + 2)) && blink > 0.9) {
            ctx.globalAlpha = 0.5
            ctx.fillRect(x * cell, y * cell, cell - 1, cell - 1)
          }
        }
      ctx.globalAlpha = 1
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [color, bg, cell])
  return <canvas ref={ref} className="block h-full w-full" />
}

const logoMask = {
  WebkitMaskImage: "url(/aksum-black.png)",
  maskImage: "url(/aksum-black.png)",
  WebkitMaskSize: "100% 100%",
  maskSize: "100% 100%",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
} as const

// 1. The page closes the way it opens: the port again, dissolving upwards.
function FooterMirror() {
  return (
    <section className="relative flex min-h-[760px] flex-col justify-between overflow-hidden bg-[#F3F2EE] text-white">
      <FxMedia src={VIDEO} poster={POSTER} fx="dissolve" edge="top" />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(14,18,22,.8) 0%, rgba(14,18,22,.35) 40%, rgba(14,18,22,0) 62%)" }} />
      <div className="h-[300px]" />
      <div className="relative flex flex-col items-center gap-8 px-5 text-center">
        <Headline cls="max-w-[900px] text-[clamp(36px,5vw,76px)]" grey="text-white/70" />
        <Cta />
      </div>
      <div className="relative flex flex-col gap-6 px-4 pb-6 pt-16 sm:px-6 lg:px-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/aksum-white.png" alt="Aksum" className="h-7 w-auto self-start" />
        <Links cls="border-t border-white/30 pt-4" />
      </div>
    </section>
  )
}

// 2. The real logo as a window onto the port.
function FooterWindow() {
  return (
    <section className="flex flex-col gap-10 overflow-hidden bg-[#F3F2EE] px-4 pt-24 text-[#151513] sm:px-6 lg:px-10">
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
        <Headline cls="max-w-[820px] text-[clamp(36px,5vw,76px)]" grey="text-[#151513]/45" />
        <Cta dark />
      </div>
      <Links cls="border-t border-[#151513]/25 pt-4" />
      <div className="relative -mb-[2px] w-full" style={{ aspectRatio: LOGO_RATIO, ...logoMask }}>
        <FxMedia src={VIDEO} poster={POSTER} fx="none" />
      </div>
    </section>
  )
}

// 3. Dark block; the logo is built out of the squares themselves.
function FooterMosaic() {
  return (
    <section className="bg-[#F3F2EE]">
      <PixelEdge color="#0F2A24" up />
      <div className="flex flex-col gap-8 bg-[#0F2A24] px-4 pb-6 pt-16 text-[#F3F2EE] sm:px-6 lg:px-10">
        <div className="flex flex-col items-center gap-8 text-center">
          <Headline cls="max-w-[900px] text-[clamp(36px,5vw,76px)]" grey="text-[#F3F2EE]/55" />
          <Cta />
        </div>
        <div className="w-full" style={{ aspectRatio: LOGO_RATIO * 0.82 }}>
          <PixelLogo color="#F3F2EE" bg="#0F2A24" />
        </div>
        <Links cls="border-t border-[#F3F2EE]/25 pt-4" />
      </div>
    </section>
  )
}

// 4. Colophon: quiet, editorial, the squares only as a rule.
function FooterColophon() {
  const t = useT()
  return (
    <section className="bg-[#F3F2EE] px-4 pt-24 text-[#151513] sm:px-6 lg:px-10">
      <div className="grid gap-12 pb-16 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="flex flex-col items-start gap-8">
          <Headline cls="max-w-[820px] text-[clamp(36px,5vw,76px)]" grey="text-[#151513]/45" />
          <Cta dark />
        </div>
        <div className={`flex flex-col gap-3 self-end ${mono}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/aksum-black.png" alt="Aksum" className="mb-4 h-8 w-auto self-start" />
          <span className="text-[#151513]/50">[ {t.hero.badge} ]</span>
          {[t.ctaFooter.nav.contact, t.ctaFooter.nav.privacy, t.ctaFooter.nav.cookies, t.ctaFooter.nav.terms].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>
      </div>
      <div className={`flex justify-between border-t border-[#151513] py-4 ${mono}`}>
        <span>{t.ctaFooter.copyright}</span>
        <span>{t.home.madeBy} algoreto</span>
      </div>
      <div className="-mx-4 sm:-mx-6 lg:-mx-10">
        <PixelEdge color="#1E5A45" rows={7} seed={4} up />
        <div className="h-10 bg-[#1E5A45]" />
      </div>
    </section>
  )
}

const OPTIONS = [
  { id: "1", name: "El puerto vuelve", el: <FooterMirror /> },
  { id: "2", name: "Logo ventana", el: <FooterWindow /> },
  { id: "3", name: "Logo de cuadraditos", el: <FooterMosaic /> },
  { id: "4", name: "Colofón", el: <FooterColophon /> },
] as const

export default function FooterLab() {
  const [opt, setOpt] = useState<string>("1")
  const current: ReactNode = OPTIONS.find((o) => o.id === opt)?.el
  return (
    <main className="bg-[#F3F2EE]">
      <div className="sticky top-0 z-50 flex flex-wrap items-center gap-2 bg-[#151513] px-4 py-2.5 text-white">
        <span className={`${mono} mr-3 text-white/60`}>Pie</span>
        {OPTIONS.map((o) => (
          <button key={o.id} onClick={() => setOpt(o.id)} className={`rounded-full px-3.5 py-1.5 ${mono} ${opt === o.id ? "bg-white text-[#151513]" : "border border-white/30"}`}>
            {o.id} · {o.name}
          </button>
        ))}
        <Link href="/" className={`${mono} ml-auto underline`}>
          Ver la home con el hero nuevo
        </Link>
      </div>
      <div className="px-4 py-24 sm:px-6 lg:px-10">
        <p className={`${mono} text-[#151513]/50`}>[ fin de la página: aquí arriba va la FAQ ]</p>
      </div>
      {current}
    </main>
  )
}
