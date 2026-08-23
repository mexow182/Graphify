import { SectionHeading } from "@/components/ui/section-heading"
import { proceso } from "@/data/notaria"

export function Proceso() {
  return (
    <section id="proceso" className="scroll-mt-24 py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Cuatro pasos, sin sorpresas"
          description="Sabes desde el primer día qué se necesita, cuánto cuesta y cuándo estará listo."
        />

        <ol className="mt-10 grid gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
          {proceso.map((etapa, indice) => (
            <li key={etapa.paso} className="relative">
              {/* Línea que enlaza los pasos en pantallas grandes */}
              {indice < proceso.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-14 right-0 top-6 hidden h-px bg-gradient-to-r from-brass/45 to-transparent lg:block"
                />
              )}

              <span className="relative z-10 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-brass/40 bg-background font-serif text-sm font-semibold text-wine dark:text-brass">
                {etapa.paso}
              </span>

              <h3 className="mt-4 text-lg font-semibold sm:mt-5">{etapa.titulo}</h3>
              <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-2.5">
                {etapa.texto}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
