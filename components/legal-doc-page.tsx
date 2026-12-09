import Link from "next/link"
import { Header } from "@/components/header"
import { SiteFooter } from "@/components/home/closing"
import { LegalMarkdownBody } from "@/components/legal-markdown"
import { getServerLocale, getServerT } from "@/lib/i18n/server"
import type { LegalSlug } from "@/lib/legal/config"
import { loadLegalDoc } from "@/lib/legal/load-doc"

export async function LegalDocPage({ slug }: { slug: LegalSlug }) {
  const locale = await getServerLocale()
  const markdown = await loadLegalDoc(slug, locale)
  const t = await getServerT()

  return (
    <div className="min-h-screen bg-[var(--mkt-bg)] text-[var(--mkt-text)]">
      <Header />
      <main>
        <div className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:pt-40">
          <Link
            href="/"
            className="mb-12 inline-flex py-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--mkt-text-muted)] transition-colors hover:text-[var(--mkt-text)]"
          >
            {t.shared.footerNav.back}
          </Link>
          <article className="pb-8">
            <LegalMarkdownBody markdown={markdown} />
          </article>
        </div>
      </main>
      <div className="px-4 sm:px-6 lg:px-10">
        <SiteFooter />
      </div>
    </div>
  )
}
