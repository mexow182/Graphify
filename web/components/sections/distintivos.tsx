import { CalendarClock, MapPin, ShieldCheck } from "lucide-react"

import { notaria } from "@/data/notaria"

const puntos = [
  {
    icono: ShieldCheck,
    titulo: "Fe pública",
    texto: `${notaria.distrito}, Coahuila`,
  },
  {
    icono: CalendarClock,
    titulo: "Con cita previa",
    texto: "Tu expediente se revisa antes de que llegues",
  },
  {
    icono: MapPin,
    titulo: "Los Álamos",
    texto: `${notaria.direccion.calle}, Saltillo`,
  },
]

/**
 * Franja de confianza bajo los botones del hero.
 * Deliberadamente sobria: datos verificables, sin cifras de mercadotecnia.
 */
export function Distintivos() {
  return (
    <ul className="mx-auto grid max-w-3xl grid-cols-3 gap-3 rounded-xl border border-brass/25 bg-background/70 px-4 py-5 backdrop-blur-sm sm:gap-6 sm:p-6">
      {puntos.map((punto) => (
        <li key={punto.titulo} className="flex flex-col items-center gap-2 text-center">
          <punto.icono
            className="h-5 w-5 text-wine dark:text-brass"
            aria-hidden="true"
          />
          <p className="text-xs font-medium leading-tight sm:text-sm">{punto.titulo}</p>
          {/* La descripción se omite en móvil: el título ya comunica el punto */}
          <p className="hidden text-xs leading-snug text-muted-foreground sm:block">
            {punto.texto}
          </p>
        </li>
      ))}
    </ul>
  )
}
