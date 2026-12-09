"use client"

// The port video with an optional effect drawn on a canvas.

import { useEffect, useRef } from "react"

export type Fx = "none" | "dissolve"
export type Edge = "top" | "bottom"

const PAPER = "#F3F2EE"
const hash = (x: number, y: number) => {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return n - Math.floor(n)
}

export function FxMedia({ src, poster, fx, edge = "bottom", still }: { src: string; poster: string; fx: Fx; edge?: Edge; still?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (still) v.pause()
    else v.play().catch(() => {})
  }, [still])

  useEffect(() => {
    if (fx === "none") return
    const el = wrap.current!
    const cv = canvas.current!
    const v = video.current!
    const ctx = cv.getContext("2d")!
    const small = document.createElement("canvas")
    const sctx = small.getContext("2d", { willReadFrequently: true })!
    const img = new Image()
    img.src = poster
    const cell = 14
    let raf = 0
    let last = 0

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw)
      if (now - last < 66) return
      last = now
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      if (cv.width !== w || cv.height !== h) {
        cv.width = w
        cv.height = h
      }
      const ready = v.readyState >= 2
      const source: CanvasImageSource | null = ready ? v : img.complete && img.naturalWidth ? img : null
      if (!source) return
      const sw = ready ? v.videoWidth : img.naturalWidth
      const sh = ready ? v.videoHeight : img.naturalHeight
      const cols = Math.ceil(w / cell)
      const rows = Math.ceil(h / cell)
      small.width = cols
      small.height = rows
      // object-fit: cover, centred
      const k = Math.max((cols * cell) / sw, (rows * cell) / sh)
      const cw = (cols * cell) / k
      const ch = (rows * cell) / k
      sctx.drawImage(source, (sw - cw) / 2, (sh - ch) / 2, cw, ch, 0, 0, cols, rows)

      const d = sctx.getImageData(0, 0, cols, rows).data
      // dissolve: crisp video shows through; towards the edge it turns into
      // blocks, and the last rows drop out to paper.
      ctx.clearRect(0, 0, w, h)
      const drift = Math.floor(now / 900)
      for (let y = 0; y < rows; y++) {
        const t = edge === "bottom" ? y / (rows - 1) : 1 - y / (rows - 1)
        const p = Math.max(0, (t - 0.55) / 0.35)
        const q = Math.max(0, (t - 0.8) / 0.2) ** 1.5
        if (p <= 0) continue
        for (let x = 0; x < cols; x++) {
          const r = hash(x, y)
          const r2 = hash(x + 31, y + 17 + (hash(x, y + 5) > 0.93 ? drift : 0))
          if (r2 < q) ctx.fillStyle = PAPER
          else if (r < p) {
            const i = (y * cols + x) * 4
            ctx.fillStyle = `rgb(${d[i]},${d[i + 1]},${d[i + 2]})`
          } else continue
          ctx.fillRect(x * cell, y * cell, cell, cell)
        }
      }
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [fx, edge, poster])

  return (
    <div ref={wrap} className="absolute inset-0 overflow-hidden">
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
      {fx === "dissolve" && <canvas ref={canvas} className="absolute inset-0 h-full w-full" />}
    </div>
  )
}
