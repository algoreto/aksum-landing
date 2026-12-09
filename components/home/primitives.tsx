"use client"

import { motion, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-accent)]",
        className,
      )}
    >
      [ {children} ]
    </p>
  )
}

/** Two-tone editorial title: the lead in ink, the accent half in grey. */
export function SplitTitle({
  lead,
  accent,
  className,
  accentClassName = "text-[var(--mkt-text-faint)]",
}: {
  lead: string
  accent: string
  className?: string
  accentClassName?: string
}) {
  return (
    <h2
      className={cn(
        "text-balance font-serif text-[clamp(34px,4.4vw,64px)] font-normal leading-[1.05] tracking-[-0.02em]",
        className,
      )}
    >
      {lead} <span className={accentClassName}>{accent}</span>
    </h2>
  )
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode
  delay?: number
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.8, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export const SHELL = "mx-auto w-full max-w-[1280px]"
export const GUTTER = "px-4 sm:px-6 lg:px-10"
