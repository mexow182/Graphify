import Image from "next/image"
import { Clock, MapPin, Navigation } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/ui/section-heading"
import { notaria } from "@/data/notaria"

/**
 * Fuente de la imagen de la fachada.
 *
 * Por omisión se usa la ilustración vectorial incluida en el repositorio, que
 * ya viene en la paleta del sitio. Para publicar la fotografía real:
 *
 *   1. npm run optimize:image -- ruta/a/la-foto.jpg
 *   2. cambia esta constante a "/fachada-notaria-97.jpg"
 *
 * El tratamiento visual (viñeta, capa vino y filete de latón) está aplicado en
 * el marcado, no en el archivo: mantiene la armonía con el resto de la interfaz
 * sea ilustración o fotografía.
 */
const FUENTE_IMAGEN = "/fachada-notaria-97.svg"

export function Fachada() {
  return (
    <section
      id="despacho"
      className="scroll-mt-24 border-y border-border/70 bg-secondary/40 py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Imagen */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-xl border border-brass/25 bg-wine-deep shadow-xl shadow-wine/10">
              <Image
                src={FUENTE_IMAGEN}
                alt={`Fachada de la ${notaria.nombre} en ${notaria.direccion.completa}`}
                width={1200}
                height={756}
                sizes="(max-width: 1024px) 100vw, 560px"
                priority={false}
                className="h-auto w-full object-cover"
              />
              {/* Capa de armonía: unifica el rojo de la fachada con la paleta */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,color-mix(in_oklab,var(--brand-wine-deep)_45%,transparent),transparent_45%)] mix-blend-multiply"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-brass/20"
              />
            </div>

            {/* Tarjeta flotante con la dirección */}
            <div className="relative z-10 mx-4 -mt-10 rounded-lg border border-border bg-card p-5 shadow-lg sm:mx-8">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-wine dark:text-brass"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium">
                    {notaria.direccion.calle}, {notaria.direccion.colonia}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    C.P. {notaria.direccion.cp} · {notaria.direccion.ciudad},{" "}
                    {notaria.direccion.estado}
                  </p>
                  <a
                    href={notaria.direccion.comoLlegar}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-wine underline-offset-4 hover:underline dark:text-brass"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    Cómo llegar
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="El despacho"
              title="Una notaría de puertas abiertas en Los Álamos"
              className="max-w-none"
            />

            <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              <p>
                La <strong className="font-medium text-foreground">
                  {notaria.nombre}
                </strong>{" "}
                atiende en {notaria.direccion.calle}, colonia{" "}
                {notaria.direccion.colonia}, dentro del{" "}
                {notaria.distrito}. Es un despacho de trato directo: quien te
                recibe es quien lleva tu asunto.
              </p>
              <p>
                {notaria.titular.semblanza}
              </p>
              <p>
                Cada instrumento se lee en voz alta y se explica antes de
                firmarse. Nadie sale de aquí con una escritura que no entiende.
              </p>
            </div>

            {/* Horario */}
            <div className="mt-8 rounded-lg border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 font-sans text-sm font-semibold">
                <Clock
                  className="h-4 w-4 text-wine dark:text-brass"
                  aria-hidden="true"
                />
                Horario de atención
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm">
                {notaria.horario.map((bloque) => (
                  <div
                    key={bloque.dias}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border/50 pb-2.5 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted-foreground">{bloque.dias}</dt>
                    <dd className="font-medium tabular-nums">{bloque.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#agendar">Agendar visita</a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={`tel:${notaria.contacto.telefonoE164}`}>
                  Llamar al {notaria.contacto.telefono}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
