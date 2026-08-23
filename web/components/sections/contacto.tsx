import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/ui/section-heading"
import { notaria } from "@/data/notaria"

const mapaSrc = `https://www.google.com/maps?q=${notaria.direccion.coords.lat},${notaria.direccion.coords.lng}&hl=es&z=16&output=embed`

export function Contacto() {
  return (
    <section id="contacto" className="scroll-mt-24 py-14 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contacto"
          title="Visítanos en Los Álamos"
          description="Estamos sobre la calle Cuba, a unos minutos del bulevar Venustiano Carranza."
        />

        <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-5">
          {/* Datos */}
          <div className="lg:col-span-2">
            <ul className="space-y-5 sm:space-y-6">
              <DatoContacto icono={MapPin} titulo="Dirección">
                <p>{notaria.direccion.calle}</p>
                <p>Col. {notaria.direccion.colonia}</p>
                <p>
                  C.P. {notaria.direccion.cp} · {notaria.direccion.ciudad},{" "}
                  {notaria.direccion.estado}
                </p>
                <p className="mt-1.5 font-mono text-xs text-muted-foreground/80">
                  {notaria.direccion.plusCode}
                </p>
              </DatoContacto>

              <DatoContacto icono={Phone} titulo="Teléfono">
                <a
                  href={`tel:${notaria.contacto.telefonoE164}`}
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
                >
                  {notaria.contacto.telefono}
                </a>
              </DatoContacto>

              <DatoContacto icono={Mail} titulo="Correo">
                <a
                  href={`mailto:${notaria.contacto.email}`}
                  className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline"
                >
                  {notaria.contacto.email}
                </a>
              </DatoContacto>

              <DatoContacto icono={Clock} titulo="Horario">
                {notaria.horario.map((bloque) => (
                  <p key={bloque.dias}>
                    <span className="text-foreground">{bloque.dias}:</span>{" "}
                    {bloque.horas}
                  </p>
                ))}
              </DatoContacto>
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg">
                <a href="#agendar">Agendar visita</a>
              </Button>
              {notaria.contacto.whatsapp && (
                <Button asChild size="lg" variant="outline">
                  <a
                    href={`https://wa.me/${notaria.contacto.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                    Escribir por WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* Mapa */}
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-xl border border-border bg-secondary shadow-sm">
              {/* Respaldo visible si el navegador o la red bloquean el mapa */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
                <MapPin
                  className="h-8 w-8 text-wine dark:text-brass"
                  aria-hidden="true"
                />
                <p className="text-sm font-medium">{notaria.direccion.completa}</p>
                <a
                  href={notaria.direccion.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-wine underline underline-offset-4 dark:text-brass"
                >
                  Ver en Google Maps
                </a>
              </div>
              <iframe
                src={mapaSrc}
                title={`Ubicación de la ${notaria.nombre} en el mapa`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="relative h-[280px] w-full border-0 sm:h-[420px] lg:h-full lg:min-h-[520px]"
              />
            </div>
            <a
              href={notaria.direccion.comoLlegar}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-wine underline underline-offset-4 hover:no-underline dark:text-brass"
            >
              Abrir en Google Maps y trazar ruta →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function DatoContacto({
  icono: Icono,
  titulo,
  children,
}: {
  icono: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  titulo: string
  children: React.ReactNode
}) {
  return (
    <li className="flex gap-4">
      <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-wine/8 text-wine dark:bg-brass/10 dark:text-brass">
        <Icono className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0">
        <h3 className="font-sans text-sm font-semibold">{titulo}</h3>
        <div className="mt-1.5 space-y-0.5 text-sm leading-relaxed text-muted-foreground">
          {children}
        </div>
      </div>
    </li>
  )
}
