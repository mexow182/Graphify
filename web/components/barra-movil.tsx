"use client"

import * as React from "react"
import { CalendarCheck, Phone } from "lucide-react"

import { notaria } from "@/data/notaria"
import { cn } from "@/lib/utils"

/**
 * Barra fija de acciones en móvil.
 *
 * Evita que el visitante tenga que recorrer toda la página para llamar o
 * agendar. Aparece al salir del hero y se oculta al llegar al formulario,
 * donde estorbaría. Sólo se muestra por debajo de `sm`.
 */
export function BarraMovil() {
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const hero = document.getElementById("hero")
    const agendar = document.getElementById("agendar")
    const pie = document.querySelector("footer")
    if (!hero) return

    let fueraDelHero = false
    let enZonaFinal = false

    const actualizar = () => setVisible(fueraDelHero && !enZonaFinal)

    const obsHero = new IntersectionObserver(
      ([entrada]) => {
        fueraDelHero = !entrada.isIntersecting
        actualizar()
      },
      { threshold: 0, rootMargin: "-70% 0px 0px 0px" },
    )
    obsHero.observe(hero)

    const observadores = [obsHero]

    // Se esconde sobre el formulario y el pie, donde duplicaría las acciones
    const zonaFinal = [agendar, pie].filter(Boolean) as Element[]
    if (zonaFinal.length > 0) {
      const visibles = new Set<Element>()
      const obsFinal = new IntersectionObserver(
        (entradas) => {
          for (const entrada of entradas) {
            if (entrada.isIntersecting) visibles.add(entrada.target)
            else visibles.delete(entrada.target)
          }
          enZonaFinal = visibles.size > 0
          actualizar()
        },
        { threshold: 0 },
      )
      zonaFinal.forEach((el) => obsFinal.observe(el))
      observadores.push(obsFinal)
    }

    return () => observadores.forEach((o) => o.disconnect())
  }, [])

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md sm:hidden",
        "transition-transform duration-300 [padding-bottom:env(safe-area-inset-bottom)]",
        visible ? "translate-y-0" : "translate-y-full",
      )}
      // Fuera de la vista no debe ser alcanzable por teclado ni por lectores
      aria-hidden={!visible}
      {...(!visible && { inert: "" as unknown as boolean })}
    >
      <div className="flex gap-2 p-3">
        <a
          href={`tel:${notaria.contacto.telefonoE164}`}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-md border border-wine/25 text-sm font-medium text-wine transition-colors active:bg-wine/5 dark:border-brass/30 dark:text-brass"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>
        <a
          href="#agendar"
          className="inline-flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-md bg-primary text-sm font-medium text-primary-foreground transition-colors active:bg-primary/90"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          Agendar visita
        </a>
      </div>
    </div>
  )
}
