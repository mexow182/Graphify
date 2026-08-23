import { Facebook, Mail, MapPin, Phone } from "lucide-react"

import { Escudo } from "@/components/escudo"
import { notaria, servicios } from "@/data/notaria"

export function SiteFooter() {
  const anio = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-wine-deep text-ivory">
      {/* Espacio para que la barra fija de móvil no tape el aviso legal */}
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Escudo className="h-11 w-11 text-brass" />
              <div>
                <p className="font-serif text-lg font-semibold">
                  {notaria.nombre}
                </p>
                <p className="text-sm text-ivory/65">
                  {notaria.distrito} · {notaria.estado}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-pretty text-sm leading-relaxed text-ivory/70 sm:mt-6">
              Fe pública para los actos que ordenan tu patrimonio: escrituración,
              testamentos, sociedades y certificaciones, con explicación clara
              en cada paso.
            </p>

            <p className="mt-6 text-sm text-ivory/85">
              {notaria.titular.nombre}
              <span className="block text-xs text-ivory/55">
                {notaria.titular.cargo}
              </span>
            </p>
          </div>

          {/* Servicios */}
          <nav aria-label="Servicios">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Servicios
            </h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm sm:grid-cols-1">
              {servicios.map((servicio) => (
                <li key={servicio.slug}>
                  <a
                    href="#servicios"
                    className="inline-flex min-h-9 items-center text-ivory/70 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                  >
                    {servicio.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contacto */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Contacto
            </h2>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a
                  href={notaria.direccion.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center text-ivory/70 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  {notaria.direccion.calle}, {notaria.direccion.colonia},{" "}
                  {notaria.direccion.cp} {notaria.direccion.ciudad}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a
                  href={`tel:${notaria.contacto.telefonoE164}`}
                  className="inline-flex min-h-9 items-center text-ivory/70 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  {notaria.contacto.telefono}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a
                  href={`mailto:${notaria.contacto.email}`}
                  className="inline-flex min-h-9 items-center break-all text-ivory/70 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  {notaria.contacto.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Facebook className="mt-0.5 h-4 w-4 shrink-0 text-brass" aria-hidden="true" />
                <a
                  href={notaria.redes.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center text-ivory/70 underline-offset-4 transition-colors hover:text-ivory hover:underline"
                >
                  Notaría Pública 97
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/12 pt-7 sm:mt-14 sm:pt-8 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anio} {notaria.nombre}. Todos los derechos reservados.
          </p>
          <p className="text-pretty">
            Actuación conforme a la Ley del Notariado del Estado de Coahuila de
            Zaragoza. La información de este sitio es orientativa y no
            constituye asesoría jurídica particular.
          </p>
        </div>
      </div>
    </footer>
  )
}
