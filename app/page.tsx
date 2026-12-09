import { Header } from "@/components/header"
import { Hero } from "@/components/home/hero"
import { Integrations } from "@/components/home/integrations"
import { Pillars } from "@/components/home/pillars"
import { SystemScene } from "@/components/home/system-scene"
import { Audiences } from "@/components/home/audiences"
import { Faq } from "@/components/home/faq"
import { Closing } from "@/components/home/closing"

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[var(--mkt-bg)] text-[var(--mkt-text)]">
      <Header />
      <Hero />
      <Integrations />
      <Pillars />
      <SystemScene />
      <Audiences />
      <Faq />
      <Closing />
    </main>
  )
}
