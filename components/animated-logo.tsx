"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { useReducedMotion } from "framer-motion"

// The header wordmark. Every so often a front of loose squares (the same ones the
// hero and footer dissolve into) eats the logo down to a single square, which buds
// a few neighbours and then rebuilds the name.

const RATIO = 612 / 137
const ROWS = 10
const COLS = Math.round(ROWS * RATIO)
const S = 3 // side of the remaining square, in cells
const BAND = 9
const CYCLE = 14 // seconds
const FIRST = 3.5 // seconds before the first run

const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}
const clamp = (v: number) => Math.max(0, Math.min(1, v))

export function AnimatedLogo({ dark, className }: { dark: boolean; className?: string }) {
  const wrap = useRef<HTMLSpanElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const darkRef = useRef(dark)
  darkRef.current = dark
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const cv = canvas.current!
    const el = wrap.current!
    const still = el.querySelector("img")!
    const ctx = cv.getContext("2d")!
    const cells: [number, number, number][] = []
    const on = new Set<number>()
    const src = new window.Image()
    src.src = "/aksum-black.png"
    src.onload = () => {
      const k = 4
      const c = document.createElement("canvas")
      c.width = COLS * k
      c.height = ROWS * k
      const x = c.getContext("2d", { willReadFrequently: true })!
      x.drawImage(src, 0, 0, c.width, c.height)
      const d = x.getImageData(0, 0, c.width, c.height).data
      for (let r = 0; r < ROWS; r++)
        for (let q = 0; q < COLS; q++) {
          let s = 0
          for (let j = 0; j < k; j++) for (let i = 0; i < k; i++) s += d[((r * k + j) * c.width + q * k + i) * 4 + 3]
          if (s / (k * k) > 120) {
            cells.push([q, r, hash(q, r)])
            on.add(r * COLS + q)
          }
        }
    }

    let raf = 0
    let last = 0
    let idle = true
    const t0 = performance.now()
    const r0 = Math.round((ROWS - S) / 2)

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (now - last < 40 || !cells.length) return
      last = now
      const t = (now - t0) / 1000 - FIRST
      const u = t < 0 ? 0 : (t % CYCLE) / CYCLE
      // 0..1: how far the logo has collapsed into the square
      let p = 0
      const a = 2.0 / CYCLE, hold = 1.3 / CYCLE, b = 2.4 / CYCLE
      if (t >= 0) {
        if (u < a) p = u / a
        else if (u < a + hold) p = 1
        else if (u < a + hold + b) p = 1 - (u - a - hold) / b
      }
      if (p <= 0) {
        if (!idle) {
          ctx.clearRect(0, 0, cv.width, cv.height)
          still.style.opacity = "1"
          idle = true
        }
        return
      }
      idle = false
      const dpr = Math.min(window.devicePixelRatio || 1, 3)
      const W = Math.round(el.clientWidth * dpr)
      const H = Math.round(el.clientHeight * dpr)
      if (cv.width !== W || cv.height !== H) {
        cv.width = W
        cv.height = H
      }
      const ink = darkRef.current ? "#ffffff" : "#151513"
      const acc = darkRef.current ? "#EDBE72" : "#1E5A45"
      const cw = W / COLS
      const ch = H / ROWS
      const gap = Math.max(0.5, cw * 0.1)
      const sq = (q: number, r: number, alpha: number, col: string) => {
        ctx.globalAlpha = alpha
        ctx.fillStyle = col
        ctx.fillRect(q * cw, r * ch, cw - gap, ch - gap)
      }
      const e = p * p * (3 - 2 * p)
      const f = COLS + BAND - (COLS + BAND * 2) * e // the front, moving right to left
      const k = clamp(p / 0.08)
      still.style.opacity = String(1 - k)
      ctx.clearRect(0, 0, W, H)
      const tick = Math.floor(t * 7)
      for (const [q, r, h] of cells) {
        if (q < S && r >= r0 && r < r0 + S) continue
        if (q + BAND * (h - 0.5) < f) sq(q, r, k, ink)
      }
      // loose squares around the front
      for (let r = 0; r < ROWS; r++)
        for (let q = Math.max(S, Math.floor(f - BAND)); q < Math.min(COLS, f + BAND); q++) {
          const d = Math.abs(q - f) / BAND
          const n = hash(q * 1.7 + tick * 0.13, r * 2.3 - tick * 0.07)
          if (n > 0.72 + 0.28 * d) sq(q, r, k * (1 - d) * 0.9, n > 0.95 ? acc : ink)
        }
      // alone, the square buds a few neighbours
      if (f < S + 3) {
        const g = 0.5 + 0.5 * Math.sin(t * 3.2)
        for (let r = r0 - 2; r < r0 + S + 2; r++)
          for (let q = 0; q < S + 5; q++) {
            if (q < S && r >= r0 && r < r0 + S) continue
            const n = hash(q + Math.floor(t * 4) * 0.31, r)
            const d = Math.hypot(q - S / 2, r - ROWS / 2) / 6
            if (n > 0.62 + 0.5 * d - 0.12 * g) sq(q, r, 0.85, n > 0.9 ? ink : acc)
          }
      }
      // the square fills in as the front reaches it
      const fill = clamp((S + BAND * 1.2 - f) / (BAND * 1.2))
      for (let r = r0; r < r0 + S; r++)
        for (let q = 0; q < S; q++) {
          if (fill >= 1 || hash(q + 9, r + 3) < fill) sq(q, r, 1, acc)
          else if (on.has(r * COLS + q)) sq(q, r, k, ink)
        }
      ctx.globalAlpha = 1
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      still.style.opacity = "1"
    }
  }, [reduce])

  return (
    <span ref={wrap} className={`relative inline-block ${className ?? ""}`} style={{ aspectRatio: RATIO }}>
      <Image
        src={dark ? "/aksum-white.png" : "/aksum-black.png"}
        alt="Aksum"
        width={612}
        height={137}
        priority
        className="block h-full w-full"
      />
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    </span>
  )
}
