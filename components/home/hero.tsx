"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { useT } from "@/lib/i18n/locale-context"

export function Hero() {
  const t = useT()
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 22 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: [0.22, 0.8, 0.36, 1] as const },
  })

  return (
    <section
      id="hero"
      className="relative flex min-h-[max(100svh,640px)] flex-col justify-between overflow-hidden bg-[#2b3038] text-white"
    >
      <Image
        src="/highlands-hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_60%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(14,18,22,0.55) 0%, rgba(14,18,22,0.28) 45%, rgba(14,18,22,0) 75%)",
        }}
      />

      <div className="relative flex flex-1 flex-col items-center justify-center gap-7 px-4 pb-16 pt-32 text-center sm:px-10">
        <motion.h1
          {...rise(0.05)}
          className="max-w-[1080px] text-balance font-serif text-[clamp(42px,6.3vw,92px)] font-normal leading-[1.02] tracking-[-0.025em]"
        >
          {t.hero.title}, <span className="text-white/65">{t.hero.accentLine}</span>
        </motion.h1>
        <motion.p
          {...rise(0.2)}
          className="max-w-[600px] text-pretty text-[17px] leading-[1.5] text-white/90 md:text-[18px]"
        >
          {t.hero.subheadline}
        </motion.p>
        <motion.div {...rise(0.32)}>
          <Link
            href="/request-demo"
            className="inline-flex min-h-12 items-center rounded-[5px] bg-white px-6 font-mono text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text)] transition-opacity hover:opacity-85"
          >
            {t.hero.primaryCta}
          </Link>
        </motion.div>
      </div>

      <div className="relative flex flex-wrap justify-between gap-3 px-4 pb-6 font-mono text-[12px] font-medium uppercase tracking-[0.08em] [text-shadow:0_1px_10px_rgba(0,0,0,0.5)] sm:px-6 lg:px-10">
        <span>[ {t.hero.badge} ]</span>
      </div>
    </section>
  )
}
