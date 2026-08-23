import {
  Building2,
  FileCheck2,
  Landmark,
  Plus,
  ScrollText,
  Stamp,
  Users,
  type LucideIcon,
} from "lucide-react"

import { SectionHeading } from "@/components/ui/section-heading"
import { servicios, type Servicio, type IconoServicio } from "@/data/notaria"

const iconos: Record<IconoServicio, LucideIcon> = {
  inmobiliario: Landmark,
  corporativo: Building2,
  sucesorio: ScrollText,
  familiar: Users,
  certificaciones: Stamp,
  poderes: FileCheck2,
}

export function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-24 py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Servicios"
          title="Todo acto que requiere fe pública"
          description="Cada trámite se atiende de principio a fin: revisión de antecedentes, cálculo de impuestos, firma e inscripción ante el Registro Público."
        />

        {/*
          En móvil los servicios se presentan como acordeón: seis tarjetas
          completas apiladas hacían la página tres veces más larga de lo
          necesario. Desde `sm` vuelven a ser una rejilla de tarjetas.
        */}
        <div className="mt-10 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card sm:hidden">
          {servicios.map((servicio) => {
            const Icono = iconos[servicio.icono]

            return (
              <details key={servicio.slug} className="group px-5">
                <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 py-4 marker:content-none">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-wine/8 text-wine dark:bg-brass/10 dark:text-brass">
                    <Icono className="h-[1.15rem] w-[1.15rem]" aria-hidden="true" />
                  </span>
                  <span className="flex-1 font-serif text-base font-semibold">
                    {servicio.titulo}
                  </span>
                  <Plus
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-wine transition-transform duration-300 group-open:rotate-45 dark:text-brass"
                  />
                </summary>
                <div className="pb-5 pl-12">
                  <DetalleServicio servicio={servicio} />
                </div>
              </details>
            )
          })}
        </div>

        <div className="mt-14 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio) => {
            const Icono = iconos[servicio.icono]

            return (
              <article
                key={servicio.slug}
                className="group relative flex flex-col rounded-xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brass/50 hover:shadow-lg hover:shadow-wine/5"
              >
                <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-wine/8 text-wine transition-colors duration-300 group-hover:bg-wine/12 dark:bg-brass/10 dark:text-brass">
                  <Icono className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="text-xl font-semibold">{servicio.titulo}</h3>

                <DetalleServicio servicio={servicio} />
              </article>
            )
          })}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground sm:mt-12">
          ¿No encuentras tu trámite?{" "}
          <a
            href="#agendar"
            className="font-medium text-wine underline underline-offset-4 hover:no-underline dark:text-brass"
          >
            Cuéntanos tu caso
          </a>{" "}
          y te decimos si corresponde a esta notaría y qué se necesita.
        </p>
      </div>
    </section>
  )
}

/** Cuerpo compartido por el acordeón móvil y la tarjeta de escritorio. */
function DetalleServicio({ servicio }: { servicio: Servicio }) {
  return (
    <>
      <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-3 sm:min-h-20">
        {servicio.resumen}
      </p>

      <ul className="mt-4 space-y-2 text-sm sm:mt-6 sm:border-t sm:border-border/70 sm:pt-5">
        {servicio.tramites.map((tramite) => (
          <li key={tramite} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-brass"
            />
            <span className="text-muted-foreground">{tramite}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 border-t border-border/70 pt-4 text-sm sm:mt-5">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground/80">
          Qué llevar a la primera cita
        </p>
        <ul className="mt-2.5 space-y-1.5 text-muted-foreground">
          {servicio.requisitos.map((requisito) => (
            <li key={requisito} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50"
              />
              {requisito}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
