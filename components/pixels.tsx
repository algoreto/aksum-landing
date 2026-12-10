"use client"

// The squares the hero and footer dissolve into, reused as the site's signature:
// section edges, button fills, the cursor trail on the hero and small markers.

import Link from "next/link"
import { useEffect, useRef, type ReactNode } from "react"
import { useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

/** Integer hash, identical on server and client (no floating-point trig). */
export function pix(x: number, y: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296
}

/**
 * A strip of squares that thins out away from the block it belongs to.
 * `side="top"` sits above the block (dense at the bottom), `"bottom"` below it.
 */
export function PixelEdge({ side, color, rows = 5, cell = 14, seed = 0, className }: { side: "top" | "bottom"; color: string; rows?: number; cell?: number; seed?: number; className?: string }) {
  const cols = 200
  let d = ""
  for (let y = 0; y < rows; y++) {
    const t = side === "top" ? (y + 1) / (rows + 1) : 1 - (y + 1) / (rows + 1)
    for (let x = 0; x < cols; x++) if (pix(x + seed * 31, y + seed * 7) < Math.pow(t, 1.5)) d += `M${x} ${y}h1v1h-1z`
  }
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${cols} ${rows}`}
      width={cols * cell}
      height={rows * cell}
      preserveAspectRatio="xMidYMid slice"
      shapeRendering="crispEdges"
      className={cn("pointer-events-none absolute inset-x-0 block w-full", side === "top" ? "bottom-full" : "top-full", className)}
      style={{ height: rows * cell }}
    >
      <path d={d} style={{ fill: color }} />
    </svg>
  )
}

/** A link styled as a button that fills with squares on hover, focus or touch. */
export function PixelButton({ href, children, className, fill = "#1E5A45", hoverText }: { href: string; children: ReactNode; className?: string; fill?: string; hoverText?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const link = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const state = useRef({ p: 0, target: 0, raf: 0 })

  const run = () => {
    const s = state.current
    if (s.raf) return
    const step = () => {
      const cv = canvas.current
      const a = link.current
      if (!cv || !a) return void (s.raf = 0)
      s.p += (s.target - s.p) * 0.16
      if (Math.abs(s.target - s.p) < 0.004) s.p = s.target
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = Math.round(cv.clientWidth * dpr)
      const H = Math.round(cv.clientHeight * dpr)
      if (cv.width !== W || cv.height !== H) {
        cv.width = W
        cv.height = H
      }
      const ctx = cv.getContext("2d")!
      const c = 8 * dpr
      const cols = Math.ceil(W / c)
      const rows = Math.ceil(H / c)
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = fill
      for (let r = 0; r < rows; r++)
        for (let q = 0; q < cols; q++) if (s.p * 1.25 > 0.1 + 0.75 * (q / cols) + 0.25 * pix(q, r)) ctx.fillRect(q * c, r * c, c + 1, c + 1)
      if (hoverText) a.style.color = s.p > 0.5 ? hoverText : ""
      s.raf = s.p === s.target ? 0 : requestAnimationFrame(step)
    }
    s.raf = requestAnimationFrame(step)
  }
  const set = (v: number) => {
    if (reduce) return
    state.current.target = v
    run()
  }
  useEffect(() => () => cancelAnimationFrame(state.current.raf), [])

  return (
    <Link
      ref={link}
      href={href}
      onPointerEnter={() => set(1)}
      onPointerLeave={() => set(0)}
      onFocus={() => set(1)}
      onBlur={() => set(0)}
      className={cn("relative inline-flex items-center overflow-hidden", className)}
    >
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <span className="relative">{children}</span>
    </Link>
  )
}

/**
 * Mouse only: where the cursor passes over the hero, the picture breaks into
 * squares for a moment. Samples the <video> inside `targetId`.
 */
export function PixelTrail({ targetId }: { targetId: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    const host = document.getElementById(targetId)
    const cv = canvas.current
    if (!host || !cv) return
    const ctx = cv.getContext("2d")!
    const small = document.createElement("canvas")
    const sctx = small.getContext("2d", { willReadFrequently: true })!
    const heat = new Map<number, number>()
    const CELL = 16
    let raf = 0
    let tick = 0

    const frame = () => {
      raf = 0
      const video = host.querySelector("video")
      const w = cv.clientWidth
      const h = cv.clientHeight
      if (cv.width !== w || cv.height !== h) {
        cv.width = w
        cv.height = h
      }
      ctx.clearRect(0, 0, w, h)
      if (!video || video.readyState < 2 || !heat.size) return void heat.clear()
      const cols = Math.ceil(w / CELL)
      const rows = Math.ceil(h / CELL)
      small.width = cols
      small.height = rows
      const k = Math.max((cols * CELL) / video.videoWidth, (rows * CELL) / video.videoHeight)
      const cw = (cols * CELL) / k
      const ch = (rows * CELL) / k
      sctx.drawImage(video, (video.videoWidth - cw) / 2, (video.videoHeight - ch) / 2, cw, ch, 0, 0, cols, rows)
      const d = sctx.getImageData(0, 0, cols, rows).data
      for (const [key, v] of heat) {
        const q = key % 4096
        const r = Math.floor(key / 4096)
        if (q >= cols || r >= rows) {
          heat.delete(key)
          continue
        }
        const i = (r * cols + q) * 4
        ctx.globalAlpha = Math.min(1, v * 1.4)
        ctx.fillStyle = pix(q, r) > 0.9 ? "#F3F2EE" : `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`
        ctx.fillRect(q * CELL, r * CELL, CELL, CELL)
        if (v - 0.022 <= 0) heat.delete(key)
        else heat.set(key, v - 0.022)
      }
      ctx.globalAlpha = 1
      if (heat.size) raf = requestAnimationFrame(frame)
    }
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect()
      const q0 = Math.floor((e.clientX - b.left) / CELL)
      const r0 = Math.floor((e.clientY - b.top) / CELL)
      tick++
      for (let r = r0 - 3; r <= r0 + 3; r++)
        for (let q = q0 - 3; q <= q0 + 3; q++) {
          const dist = Math.hypot(q - q0, r - r0)
          if (q >= 0 && r >= 0 && dist < 3.4 && pix(q + tick, r) > dist / 4.2) heat.set(r * 4096 + q, 1)
        }
      if (!raf) raf = requestAnimationFrame(frame)
    }
    host.addEventListener("pointermove", move)
    return () => {
      host.removeEventListener("pointermove", move)
      cancelAnimationFrame(raf)
    }
  }, [reduce, targetId])

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}

/** n of total squares filled: a counter without numbers. */
export function PixelCount({ n, total = 4, className }: { n: number; total?: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex gap-[3px]", className)}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={cn("block size-[8px]", i < n ? "bg-[var(--mkt-accent)]" : "bg-[var(--mkt-border-strong)]")} />
      ))}
    </span>
  )
}
