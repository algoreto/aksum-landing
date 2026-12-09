"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useT } from "@/lib/i18n/locale-context"
import { Eyebrow, GUTTER, Reveal, SHELL, SplitTitle } from "./primitives"

export function Faq() {
  const t = useT()
  const [lead, accent] = t.home.split.faq
  return (
    <section id="faq" className={`scroll-mt-24 pb-[clamp(72px,9vw,130px)] ${GUTTER}`}>
      <div className={`${SHELL} flex flex-col gap-x-16 gap-y-10 lg:flex-row`}>
        <Reveal className="flex flex-col gap-5 lg:w-[34%]">
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <SplitTitle lead={lead} accent={accent} />
        </Reveal>
        <Reveal delay={0.1} className="flex-1">
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="w-full border-t border-[var(--mkt-border-strong)]"
          >
            {t.faq.items.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={`item-${i}`}
                className="border-b border-[var(--mkt-border-strong)]"
              >
                <AccordionTrigger className="py-5 text-left text-[18px] font-normal leading-[1.3] text-[var(--mkt-text)] hover:no-underline md:text-[19px] [&>svg]:text-[var(--mkt-text-muted)]">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="max-w-[640px] pb-6 text-[16px] leading-[1.55] text-[var(--mkt-text-muted)]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
