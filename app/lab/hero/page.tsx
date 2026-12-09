"use client"

// Temporary: four hero directions side by side so Carlos can choose.
// Delete app/lab and public/lab before merging.

import Link from "next/link"
import { memo, useState, type CSSProperties, type ReactNode } from "react"
import { useT } from "@/lib/i18n/locale-context"
import { buildCity, CITY_MOTION } from "@/lib/iso-city"
import { FxMedia, type Edge, type Fx } from "./fx-media"
import "./lab.css"

const CITY = buildCity()
const CITY_VARS = {
  "--ship-x": `${CITY_MOTION.shipX}px`,
  "--ship-y": `${CITY_MOTION.shipY}px`,
  "--trolley-x": `${CITY_MOTION.trolleyX}px`,
  "--trolley-y": `${CITY_MOTION.trolleyY}px`,
} as CSSProperties

const CitySvg = memo(function CitySvg({ className }: { className?: string }) {
  return <svg viewBox="-470 -150 1090 720" className={`iso-scene ${className ?? ""}`} style={CITY_VARS} aria-hidden="true" dangerouslySetInnerHTML={{ __html: CITY }} />
})

type Variant = { id: string; label: string; video?: boolean; pos?: string }
const C: Variant[] = [
  { id: "c-desk-painting", label: "Mesa, pintada", video: true },
  { id: "c-desk-photo", label: "Mesa, foto cenital" },
]
const OPTIONS = [
  { id: "A", name: "Ciudad isométrica" },
  { id: "B", name: "Puerto pintado" },
  { id: "C", name: "Mesa de redacción" },
  { id: "D", name: "Portada de revista" },
] as const

const mono = "font-mono text-[12px] font-medium uppercase tracking-[0.08em]"

function Cta({ dark }: { dark?: boolean }) {
  const t = useT()
  return (
    <Link href="/request-demo" className={`inline-flex min-h-12 items-center rounded-[5px] px-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em] ${dark ? "bg-[#151513] text-white" : "bg-white text-[#151513]"}`}>
      {t.hero.primaryCta}
    </Link>
  )
}

function Nav({ dark }: { dark?: boolean }) {
  return (
    <div className={`relative z-10 flex items-center justify-between px-4 pt-6 sm:px-6 lg:px-10 ${dark ? "text-[#151513]" : "text-white"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark ? "/aksum-black.png" : "/aksum-white.png"} alt="Aksum" className="h-6 w-auto" />
      <span className={mono}>Product · How it works · FAQ</span>
    </div>
  )
}

function MediaHero({ variants, align }: { variants: Variant[]; align: "center" | "left" }) {
  const t = useT()
  const [i, setI] = useState(0)
  const [still, setStill] = useState(false)
  const v = variants[i]
  const img = `/lab/${v.id}.png`
  return (
    <section className="lab-grain relative flex min-h-[max(100svh,640px)] flex-col justify-between overflow-hidden bg-[#2b3038] text-white">
      {v.video && !still ? (
        <video key={v.id} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: v.pos }} src={`/lab/${v.id}.mp4`} poster={img} autoPlay muted loop playsInline />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={v.id} src={img} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: v.pos }} />
      )}
      <div aria-hidden="true" className="absolute inset-0" style={{ background: align === "center" ? "linear-gradient(180deg, rgba(14,18,22,.58) 0%, rgba(14,18,22,.3) 45%, rgba(14,18,22,0) 75%)" : "linear-gradient(90deg, rgba(14,18,22,.72) 0%, rgba(14,18,22,.4) 45%, rgba(14,18,22,0) 75%)" }} />
      <Nav />
      <div className={`relative z-10 flex flex-1 flex-col justify-center gap-7 px-4 pb-16 pt-16 sm:px-10 ${align === "center" ? "items-center text-center" : "items-start lg:px-16"}`}>
        <h1 className={`text-balance font-serif font-normal leading-[1.02] tracking-[-0.025em] ${align === "center" ? "max-w-[1080px] text-[clamp(42px,6.3vw,92px)]" : "max-w-[760px] text-[clamp(40px,5.4vw,80px)]"}`}>
          {t.hero.title}, <span className="text-white/65">{t.hero.accentLine}</span>
        </h1>
        <p className="max-w-[600px] text-pretty text-[17px] leading-[1.5] text-white/90 md:text-[18px]">{t.hero.subheadline}</p>
        <Cta />
      </div>
      <div className={`relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 pb-6 sm:px-6 lg:px-10 ${mono}`}>
        <span>[ {t.hero.badge} ]</span>
        <span className="flex flex-wrap gap-2">
          {variants.map((x, k) => (
            <button key={x.id} onClick={() => setI(k)} className={`rounded-full border px-3 py-1.5 ${k === i ? "border-white bg-white text-[#151513]" : "border-white/60 bg-black/30"}`}>
              {x.label}
            </button>
          ))}
          <button onClick={() => setStill((s) => !s)} disabled={!v.video} className="rounded-full border border-white/60 bg-black/30 px-3 py-1.5 disabled:opacity-40">
            {v.video ? (still ? "Imagen fija" : "Con vida (vídeo)") : "Sin vídeo"}
          </button>
        </span>
      </div>
    </section>
  )
}

const FXS: { id: Fx; label: string }[] = [
  { id: "none", label: "Normal" },
  { id: "dissolve", label: "Se deshace en píxeles" },
  { id: "pixel", label: "Píxel entero" },
  { id: "dots", label: "Trama de puntos" },
  { id: "tint", label: "Tinta verde" },
]
type Layout = "full" | "band" | "strip" | "frame"
const LAYOUTS: { id: Layout; label: string }[] = [
  { id: "full", label: "A sangre" },
  { id: "band", label: "Título arriba, banda abajo" },
  { id: "strip", label: "Franja panorámica" },
  { id: "frame", label: "Ventana con título dentro" },
]

function Chips<T extends string>({ label, items, value, onChange }: { label: string; items: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={`${mono} w-[92px] text-white/60`}>{label}</span>
      {items.map((x) => (
        <button key={x.id} onClick={() => onChange(x.id)} className={`rounded-full px-3 py-1 ${mono} text-[11px] ${value === x.id ? "bg-[#EDBE72] text-[#151513]" : "border border-white/30"}`}>
          {x.label}
        </button>
      ))}
    </div>
  )
}

function PortLab() {
  const t = useT()
  const [fx, setFx] = useState<Fx>("dissolve")
  const [layout, setLayout] = useState<Layout>("band")
  const [still, setStill] = useState(false)
  const media = (edge: Edge) => <FxMedia src="/lab/b-port-painting.mp4" poster="/lab/b-port-painting.png" fx={fx} edge={edge} still={still} />
  // On the dot screen the picture is paper and ink, so text over it goes dark.
  const light = fx !== "dots"
  const title = (cls: string, grey: string) => (
    <h1 className={`text-balance font-serif font-normal leading-[1.02] tracking-[-0.025em] ${cls}`}>
      {t.hero.title}, <span className={grey}>{t.hero.accentLine}</span>
    </h1>
  )
  const badge = <span className={mono}>[ {t.hero.badge} ]</span>
  let hero: ReactNode
  if (layout === "full")
    hero = (
      <section className="relative flex min-h-[max(calc(100svh-120px),640px)] flex-col justify-between overflow-hidden bg-[#F3F2EE]">
        {media("bottom")}
        {light && <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(14,18,22,.6) 0%, rgba(14,18,22,.32) 45%, rgba(14,18,22,0) 72%)" }} />}
        <div className={light ? "text-white" : "text-[#151513]"}>
          <Nav dark={!light} />
        </div>
        <div className={`relative z-10 flex flex-1 flex-col items-center justify-center gap-7 px-4 pb-24 pt-10 text-center ${light ? "text-white" : "text-[#151513]"}`}>
          {title("max-w-[1080px] text-[clamp(42px,6.3vw,92px)]", light ? "text-white/65" : "text-[#151513]/50")}
          <p className={`max-w-[600px] text-pretty text-[17px] leading-[1.5] ${light ? "text-white/90" : "rounded bg-[#F3F2EE]/85 px-3 py-1"}`}>{t.hero.subheadline}</p>
          <Cta dark={!light} />
        </div>
      </section>
    )
  else if (layout === "band")
    hero = (
      <section className="relative flex min-h-[max(calc(100svh-120px),640px)] flex-col bg-[#F3F2EE] text-[#151513]">
        <Nav dark />
        <div className="flex flex-col items-center gap-6 px-4 pb-10 pt-12 text-center">
          {title("max-w-[1000px] text-[clamp(38px,5.4vw,80px)]", "text-[#151513]/45")}
          <p className="max-w-[600px] text-pretty text-[17px] leading-[1.5] text-[#151513]/75">{t.hero.subheadline}</p>
          <Cta dark />
        </div>
        <div className="relative min-h-[300px] flex-1 text-white">
          {media("top")}
          <div className="absolute bottom-5 left-4 sm:left-6 lg:left-10">{light && badge}</div>
        </div>
      </section>
    )
  else if (layout === "strip")
    hero = (
      <section className="relative flex min-h-[max(calc(100svh-120px),640px)] flex-col bg-[#F3F2EE] text-[#151513]">
        <Nav dark />
        <div className="relative mt-6 h-[36svh] min-h-[220px]">{media("bottom")}</div>
        <div className="grid flex-1 items-end gap-8 px-4 pb-10 pt-8 sm:px-6 lg:grid-cols-[1.3fr_0.7fr] lg:px-10">
          {title("max-w-[860px] text-[clamp(38px,5.6vw,84px)]", "text-[#151513]/45")}
          <div className="flex flex-col items-start gap-6">
            {badge}
            <p className="max-w-[440px] text-pretty text-[17px] leading-[1.5] text-[#151513]/75">{t.hero.subheadline}</p>
            <Cta dark />
          </div>
        </div>
      </section>
    )
  else
    hero = (
      <section className="relative flex min-h-[max(calc(100svh-120px),640px)] flex-col bg-[#F3F2EE] text-[#151513]">
        <Nav dark />
        <div className={`relative mx-3 mb-3 mt-5 flex flex-1 flex-col justify-end overflow-hidden rounded-[10px] sm:mx-4 sm:mb-4 ${light ? "text-white" : "text-[#151513]"}`}>
          {media("top")}
          {light && <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(14,18,22,.72) 0%, rgba(14,18,22,.3) 42%, rgba(14,18,22,0) 65%)" }} />}
          <div className="relative z-10 grid items-end gap-6 p-6 lg:grid-cols-[1.3fr_0.7fr] lg:p-10">
            {title("max-w-[820px] text-[clamp(36px,5vw,76px)]", light ? "text-white/65" : "text-[#151513]/50")}
            <div className="flex flex-col items-start gap-5">
              <p className={`max-w-[420px] text-pretty text-[16px] leading-[1.5] ${light ? "text-white/90" : "rounded bg-[#F3F2EE]/85 px-3 py-1"}`}>{t.hero.subheadline}</p>
              <Cta dark={!light} />
            </div>
          </div>
        </div>
      </section>
    )
  return (
    <>
      <div className="sticky top-[46px] z-40 flex flex-col gap-1.5 border-t border-white/10 bg-[#151513] px-4 py-2 text-white">
        <Chips label="Efecto" items={FXS} value={fx} onChange={setFx} />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
          <Chips label="Proporción" items={LAYOUTS} value={layout} onChange={setLayout} />
          <button onClick={() => setStill((x) => !x)} className={`rounded-full border border-white/30 px-3 py-1 ${mono} text-[11px]`}>
            {still ? "Vídeo en pausa" : "Vídeo en marcha"}
          </button>
        </div>
      </div>
      {hero}
      <div className="bg-[#F3F2EE] px-4 py-16 text-[#151513] sm:px-6 lg:px-10">
        <p className={`${mono} text-[#151513]/50`}>[ aquí sigue la página: banda de herramientas ]</p>
      </div>
    </>
  )
}

function HeroA() {
  const t = useT()
  return (
    <section className="relative flex min-h-[max(100svh,640px)] flex-col overflow-hidden bg-[#F3F2EE] text-[#151513]">
      <Nav dark />
      <div className="grid flex-1 items-center gap-2 pb-14 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="relative z-10 flex flex-col items-center gap-6 px-4 pt-10 text-center sm:px-6 lg:items-start lg:pl-10 lg:pr-0 lg:pt-0 lg:text-left">
          <h1 className="max-w-[640px] text-balance font-serif text-[clamp(38px,4.6vw,72px)] font-normal leading-[1.02] tracking-[-0.025em]">
            {t.hero.title}, <span className="text-[#151513]/45">{t.hero.accentLine}</span>
          </h1>
          <p className="max-w-[500px] text-pretty text-[17px] leading-[1.5] text-[#151513]/75">{t.hero.subheadline}</p>
          <Cta dark />
        </div>
        <CitySvg className="h-auto w-full lg:-ml-6 lg:w-[calc(100%+24px)]" />
      </div>
      <div className={`absolute bottom-6 left-4 sm:left-6 lg:left-10 ${mono}`}>[ {t.hero.badge} ]</div>
    </section>
  )
}

function HeroD() {
  const t = useT()
  return (
    <section className="relative flex min-h-[max(100svh,640px)] flex-col overflow-hidden bg-[#F3F2EE] text-[#151513]">
      <Nav dark />
      <div className="mx-4 mt-6 flex items-end justify-between border-b border-[#151513] pb-3 sm:mx-6 lg:mx-10">
        <span className={mono}>Issue 01</span>
        <span className={mono}>[ {t.hero.badge} ]</span>
        <span className={mono}>aksum.ai</span>
      </div>
      <div className="grid flex-1 items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
        <div className="flex flex-col items-start gap-7">
          <h1 className="text-balance font-serif text-[clamp(44px,6.6vw,104px)] font-normal leading-[0.98] tracking-[-0.03em]">
            {t.hero.title}, <em className="text-[#1E5A45]">{t.hero.accentLine}</em>
          </h1>
          <p className="max-w-[520px] border-l border-[#151513] pl-5 text-pretty text-[17px] leading-[1.5] text-[#151513]/80">{t.hero.subheadline}</p>
          <Cta dark />
        </div>
        <div className="relative mx-auto w-full max-w-[400px] rotate-[2.5deg] shadow-[0_30px_60px_-20px_rgba(21,21,19,.45)]">
          <div className="lab-grain relative aspect-[3/4] overflow-hidden bg-[#0F2A24] text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/lab/b-port-painting.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/70" />
            <div className="relative flex h-full flex-col justify-between p-6">
              <div>
                <div className="font-serif text-[64px] leading-none tracking-[-0.04em]">Aksum</div>
                <div className={`mt-2 flex justify-between border-t border-white/70 pt-2 ${mono} text-[10px]`}>
                  <span>The knowledge issue</span>
                  <span>Nº 01</span>
                </div>
              </div>
              <div className={`${mono} flex flex-col gap-1.5 text-[10px]`}>
                {t.home.pillarLabels.map((l: string, k: number) => (
                  <span key={l}>
                    0{k + 1} · {l}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function HeroLab() {
  const [opt, setOpt] = useState<(typeof OPTIONS)[number]["id"]>("B")
  let hero: ReactNode
  if (opt === "A") hero = <HeroA />
  else if (opt === "B") hero = <PortLab />
  else if (opt === "C") hero = <MediaHero key="C" variants={C} align="left" />
  else hero = <HeroD />
  return (
    <main className="bg-[#151513]">
      <div className="sticky top-0 z-50 flex flex-wrap items-center gap-2 bg-[#151513] px-4 py-2.5 text-white">
        <span className={`${mono} mr-3 text-white/60`}>Hero lab</span>
        {OPTIONS.map((o) => (
          <button key={o.id} onClick={() => setOpt(o.id)} className={`rounded-full px-3.5 py-1.5 ${mono} ${opt === o.id ? "bg-white text-[#151513]" : "border border-white/30"}`}>
            {o.id} · {o.name}
          </button>
        ))}
      </div>
      {hero}
    </main>
  )
}
