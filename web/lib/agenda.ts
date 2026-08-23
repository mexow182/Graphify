import { z } from "zod"

import { servicios } from "@/data/notaria"

/* -------------------------------------------------------------------------- */
/*  Horarios disponibles                                                       */
/* -------------------------------------------------------------------------- */

/** Bloques de atención, en hora local de Saltillo (America/Monterrey). */
export const BLOQUES_ENTRE_SEMANA = [
  "09:00",
  "09:45",
  "10:30",
  "11:15",
  "12:00",
  "12:45",
  "16:00",
  "16:45",
  "17:30",
  "18:15",
] as const

export const BLOQUES_SABADO = ["09:00", "09:45", "10:30", "11:15", "12:00"] as const

/** Cuántos días hacia adelante se puede reservar. */
export const DIAS_DE_ANTICIPACION = 60

/**
 * Devuelve los horarios de un día. Cadena `YYYY-MM-DD`.
 * Se interpreta como fecha civil, sin desplazamiento de zona horaria.
 */
export function horariosDe(fecha: string): readonly string[] {
  const dia = diaDeLaSemana(fecha)
  if (dia === null) return []
  if (dia === 0) return [] // domingo
  if (dia === 6) return BLOQUES_SABADO
  return BLOQUES_ENTRE_SEMANA
}

/** 0 = domingo … 6 = sábado. `null` si la cadena no es una fecha válida. */
export function diaDeLaSemana(fecha: string): number | null {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha)
  if (!partes) return null

  const anio = Number(partes[1])
  const mes = Number(partes[2])
  const dia = Number(partes[3])

  const d = new Date(Date.UTC(anio, mes - 1, dia))
  // Rechaza fechas desbordadas como 2026-02-31
  if (
    d.getUTCFullYear() !== anio ||
    d.getUTCMonth() !== mes - 1 ||
    d.getUTCDate() !== dia
  ) {
    return null
  }
  return d.getUTCDay()
}

export function esDiaHabil(fecha: string): boolean {
  return horariosDe(fecha).length > 0
}

/** Fecha de hoy en Saltillo, como `YYYY-MM-DD`. */
export function hoyEnSaltillo(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Monterrey",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
}

/** Última fecha reservable, como `YYYY-MM-DD`. */
export function fechaLimite(): string {
  const base = new Date(`${hoyEnSaltillo()}T12:00:00Z`)
  base.setUTCDate(base.getUTCDate() + DIAS_DE_ANTICIPACION)
  return base.toISOString().slice(0, 10)
}

/** Fecha legible en español: "lunes 24 de agosto de 2026". */
export function fechaLegible(fecha: string): string {
  const d = new Date(`${fecha}T12:00:00Z`)
  return new Intl.DateTimeFormat("es-MX", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d)
}

/* -------------------------------------------------------------------------- */
/*  Validación de la solicitud                                                 */
/* -------------------------------------------------------------------------- */

const slugsDeServicio = servicios.map((s) => s.slug)

/** Acepta 10 dígitos nacionales o formato internacional. */
const telefonoValido = /^\+?[\d\s()-]{10,20}$/

export const solicitudCitaSchema = z
  .object({
    nombre: z
      .string()
      .trim()
      .min(3, "Escribe tu nombre completo.")
      .max(120, "El nombre es demasiado largo."),

    telefono: z
      .string()
      .trim()
      .regex(telefonoValido, "Escribe un teléfono a 10 dígitos.")
      .refine(
        (v) => v.replace(/\D/g, "").length >= 10,
        "El teléfono debe tener al menos 10 dígitos.",
      ),

    email: z
      .string()
      .trim()
      .max(160)
      .email("Revisa tu correo electrónico.")
      .or(z.literal(""))
      .optional(),

    servicio: z.enum(slugsDeServicio as [string, ...string[]], {
      errorMap: () => ({ message: "Elige el trámite que necesitas." }),
    }),

    fecha: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Elige una fecha.")
      .refine((f) => diaDeLaSemana(f) !== null, "Esa fecha no existe.")
      .refine((f) => f >= hoyEnSaltillo(), "Elige una fecha de hoy en adelante.")
      .refine(
        (f) => f <= fechaLimite(),
        `Sólo agendamos con ${DIAS_DE_ANTICIPACION} días de anticipación.`,
      )
      .refine(esDiaHabil, "Ese día no hay atención al público."),

    hora: z
      .string()
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Elige un horario."),

    mensaje: z
      .string()
      .trim()
      .max(1000, "El mensaje no puede exceder 1000 caracteres.")
      .optional()
      .or(z.literal("")),

    /**
     * Casilla oculta anti-spam: los robots la llenan, las personas no.
     * Se acepta cualquier valor a propósito — el manejador la revisa y
     * responde 200 para no revelarle al robot que fue detectado.
     */
    website: z.string().max(200).optional(),
  })
  .refine((datos) => horariosDe(datos.fecha).includes(datos.hora), {
    message: "Ese horario no está disponible el día elegido.",
    path: ["hora"],
  })

export type SolicitudCita = z.infer<typeof solicitudCitaSchema>

/** Texto de la solicitud, para correo o para WhatsApp. */
export function resumenSolicitud(datos: SolicitudCita): string {
  const servicio = servicios.find((s) => s.slug === datos.servicio)
  const lineas = [
    "Solicitud de cita — Notaría Pública No. 97",
    "",
    `Nombre:   ${datos.nombre}`,
    `Teléfono: ${datos.telefono}`,
    datos.email ? `Correo:   ${datos.email}` : null,
    `Trámite:  ${servicio?.titulo ?? datos.servicio}`,
    `Fecha:    ${fechaLegible(datos.fecha)}`,
    `Hora:     ${datos.hora} h`,
    datos.mensaje ? `\nComentarios:\n${datos.mensaje}` : null,
  ]
  return lineas.filter(Boolean).join("\n")
}
