"use client"

import * as React from "react"
import { Menu, Phone, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Escudo } from "@/components/escudo"
import { notaria } from "@/data/notaria"
import { cn } from "@/lib/utils"

const enlaces = [
  { href: "#servicios", texto: "Servicios" },
  { href: "#despacho", texto: "El despacho" },
  { href: "#proceso", texto: "Cómo trabajamos" },
  { href: "#testimonios", texto: "Testimonios" },
  { href: "#preguntas", texto: "Preguntas" },
  { href: "#contacto", texto: "Contacto" },
]

export function SiteHeader() {
  const [desplazado, setDesplazado] = React.useState(false)
  const [abierto, setAbierto] = React.useState(false)

  React.useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 16)
    alDesplazar()
    window.addEventListener("scroll", alDesplazar, { passive: true })
    return () => window.removeEventListener("scroll", alDesplazar)
  }, [])

  // Bloquea el desplazamiento del fondo con el menú móvil abierto
  React.useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [abierto])

  React.useEffect(() => {
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false)
    }
    window.addEventListener("keydown", alPresionar)
    return () => window.removeEventListener("keydown", alPresionar)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        desplazado
          ? "border-b border-border/70 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${notaria.nombre}, ir al inicio`}
        >
          <Escudo className="h-10 w-10 shrink-0 text-wine dark:text-brass" />
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold tracking-tight sm:text-lg">
              Notaría Pública <span className="text-wine dark:text-brass">97</span>
            </span>
            <span className="hidden text-[0.68rem] uppercase tracking-[0.18em] text-muted-foreground sm:block">
              Saltillo, Coahuila
            </span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-wine dark:hover:text-brass"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${notaria.contacto.telefonoE164}`}
            className="hidden items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-wine transition-colors hover:bg-wine/5 dark:text-brass dark:hover:bg-brass/10 xl:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {notaria.contacto.telefono}
          </a>

          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="#agendar">Agendar visita</a>
          </Button>

          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-muted lg:hidden"
          >
            {abierto ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      <div
        id="menu-movil"
        hidden={!abierto}
        className="border-t border-border bg-background/98 backdrop-blur-md lg:hidden"
      >
        <nav aria-label="Principal (móvil)" className="px-5 py-4 sm:px-8">
          <ul className="flex flex-col">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setAbierto(false)}
                  className="block border-b border-border/60 py-3 text-base text-foreground transition-colors hover:text-wine dark:hover:text-brass"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <Button asChild size="lg">
              <a href="#agendar" onClick={() => setAbierto(false)}>
                Agendar visita
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`tel:${notaria.contacto.telefonoE164}`}>
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {notaria.contacto.telefono}
              </a>
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
