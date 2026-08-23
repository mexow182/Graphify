import { Plus } from "lucide-react"

import { SectionHeading } from "@/components/ui/section-heading"
import { faqs } from "@/data/notaria"

export function Preguntas() {
  return (
    <section id="preguntas" className="scroll-mt-24 py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Las dudas que más nos plantean"
          description="Si la tuya no aparece aquí, pregúntala al agendar tu visita: la respondemos antes de que vengas."
        />

        <div className="mt-10 divide-y sm:mt-14 divide-border rounded-xl border border-border bg-card">
          {faqs.map((faq) => (
            <details key={faq.pregunta} className="group px-6">
              <summary className="flex min-h-14 cursor-pointer list-none items-start justify-between gap-4 py-5 text-left font-medium marker:content-none">
                <span className="text-balance">{faq.pregunta}</span>
                <Plus
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-wine transition-transform duration-300 group-open:rotate-45 dark:text-brass"
                />
              </summary>
              <p className="pb-5 pr-9 text-pretty text-sm leading-relaxed text-muted-foreground">
                {faq.respuesta}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
