import { Quote, Star } from "lucide-react"

import { SectionHeading } from "@/components/ui/section-heading"
import { notaria } from "@/data/notaria"
import { promedioResenas, resenas, resenasVerificadas } from "@/data/resenas"

export function Testimonios() {
  // Se copia a una constante local para conservar el estrechamiento de tipo
  // dentro de las funciones de renderizado.
  const promedio = promedioResenas

  return (
    <section
      id="testimonios"
      className="scroll-mt-24 border-y border-border/70 bg-secondary/40 py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya firmaron aquí"
          description="Trámites que empezaron con una duda y terminaron con una escritura inscrita."
        />

        {/* La calificación agregada sólo se publica con testimonios verificados */}
        {resenasVerificadas && promedio !== null && (
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="flex" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={
                    i < Math.round(promedio)
                      ? "h-5 w-5 fill-brass text-brass"
                      : "h-5 w-5 text-muted-foreground/30"
                  }
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">
                {promedio.toFixed(1)}
              </span>{" "}
              de 5 · {resenas.length} testimonios
            </p>
          </div>
        )}

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {/* En móvil se muestran tres testimonios; el resto aparece desde `sm`,
              para que la página no se alargue de más en el teléfono. */}
          {resenas.map((resena, indice) => (
            <figure
              key={resena.autor + resena.contexto}
              className={
                indice > 2
                  ? "hidden h-full flex-col rounded-xl border border-border bg-card p-6 sm:flex sm:p-7"
                  : "flex h-full flex-col rounded-xl border border-border bg-card p-6 sm:p-7"
              }
            >
              <Quote
                className="h-6 w-6 shrink-0 text-brass/45 sm:h-7 sm:w-7"
                aria-hidden="true"
              />

              <blockquote className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-foreground/90">
                {resena.texto}
              </blockquote>

              <figcaption className="mt-6 border-t border-border/70 pt-5">
                {resena.verificada && (
                  <div
                    className="mb-2 flex"
                    aria-label={`${resena.estrellas} de 5 estrellas`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        aria-hidden="true"
                        className={
                          i < resena.estrellas
                            ? "h-3.5 w-3.5 fill-brass text-brass"
                            : "h-3.5 w-3.5 text-muted-foreground/30"
                        }
                      />
                    ))}
                  </div>
                )}
                <p className="text-sm font-medium">{resena.autor}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {resena.contexto}
                  {resena.fuente ? ` · ${resena.fuente}` : ""}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Aviso de borrador — desaparece al marcar los testimonios como verificados */}
        {!resenasVerificadas && (
          <p className="mx-auto mt-10 max-w-3xl rounded-lg border border-dashed border-brass/45 bg-brass/5 px-5 py-4 text-center text-xs leading-relaxed text-muted-foreground">
            <strong className="font-semibold text-foreground">
              Nota para el despacho:
            </strong>{" "}
            estos textos son borradores de ejemplo, no reseñas reales.
            Sustitúyelos por testimonios de clientes —con su autorización— en{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.7rem]">
              data/resenas.ts
            </code>{" "}
            y marca <code className="font-mono text-[0.7rem]">verificada: true</code>.
            Hasta entonces no se publican estrellas ni calificación promedio.
          </p>
        )}

        <p className="mt-10 text-center text-sm text-muted-foreground">
          ¿Ya te atendimos?{" "}
          <a
            href={notaria.direccion.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-wine underline underline-offset-4 hover:no-underline dark:text-brass"
          >
            Déjanos tu opinión en Google
          </a>
          .
        </p>
      </div>
    </section>
  )
}
