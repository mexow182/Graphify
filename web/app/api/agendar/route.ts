import { NextResponse } from "next/server"

import { notaria } from "@/data/notaria"
import { resumenSolicitud, solicitudCitaSchema } from "@/lib/agenda"

export const runtime = "nodejs"

/* -------------------------------------------------------------------------- */
/*  Límite de peticiones                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Control de abuso en memoria. Suficiente para una instancia única.
 * Con varias instancias o despliegue sin estado, sustituir por Upstash/Redis.
 */
const VENTANA_MS = 10 * 60 * 1000
const MAX_POR_VENTANA = 5
const intentos = new Map<string, number[]>()

function excedeLimite(ip: string): boolean {
  const ahora = Date.now()
  const previos = (intentos.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS)
  previos.push(ahora)
  intentos.set(ip, previos)

  // Evita que el mapa crezca sin control
  if (intentos.size > 5000) {
    for (const [clave, marcas] of intentos) {
      if (marcas.every((t) => ahora - t >= VENTANA_MS)) intentos.delete(clave)
    }
  }

  return previos.length > MAX_POR_VENTANA
}

function ipDe(request: Request): string {
  const reenviada = request.headers.get("x-forwarded-for")
  if (reenviada) return reenviada.split(",")[0]!.trim()
  return request.headers.get("x-real-ip") ?? "desconocida"
}

/* -------------------------------------------------------------------------- */
/*  Entrega de la solicitud                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Envía la solicitud al despacho.
 *
 * Sin configuración, la solicitud sólo se registra en el log del servidor y el
 * visitante recibe confirmación con la opción de continuar por WhatsApp o
 * teléfono. Para recibirlas por correo, define en el entorno:
 *
 *   RESEND_API_KEY=...                (https://resend.com)
 *   NOTARIA_EMAIL_DESTINO=...         destinatario en el despacho
 *   NOTARIA_EMAIL_REMITENTE=...       remitente verificado en tu dominio
 *
 * Alternativamente, define AGENDA_WEBHOOK_URL para enviarla como JSON a
 * cualquier automatización (Zapier, Make, n8n, Google Sheets…).
 */
async function entregar(resumen: string, datos: unknown): Promise<boolean> {
  const webhook = process.env.AGENDA_WEBHOOK_URL
  const apiKey = process.env.RESEND_API_KEY
  const destino = process.env.NOTARIA_EMAIL_DESTINO ?? notaria.contacto.email
  const remitente = process.env.NOTARIA_EMAIL_REMITENTE

  let entregada = false

  if (webhook) {
    try {
      const r = await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ resumen, ...(datos as object) }),
      })
      entregada = r.ok
      if (!r.ok) console.error("[agendar] webhook respondió", r.status)
    } catch (error) {
      console.error("[agendar] falló el webhook:", error)
    }
  }

  if (apiKey && remitente) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from: remitente,
          to: [destino],
          subject: "Nueva solicitud de cita — sitio web",
          text: resumen,
        }),
      })
      entregada = r.ok || entregada
      if (!r.ok) console.error("[agendar] Resend respondió", r.status)
    } catch (error) {
      console.error("[agendar] falló el envío de correo:", error)
    }
  }

  if (!webhook && !apiKey) {
    console.info("[agendar] sin canal de entrega configurado:\n" + resumen)
  }

  return entregada
}

/* -------------------------------------------------------------------------- */
/*  Manejador                                                                  */
/* -------------------------------------------------------------------------- */

export async function POST(request: Request) {
  if (excedeLimite(ipDe(request))) {
    return NextResponse.json(
      {
        ok: false,
        mensaje:
          "Recibimos varias solicitudes desde este equipo. Intenta de nuevo en unos minutos o llámanos.",
      },
      { status: 429 },
    )
  }

  let cuerpo: unknown
  try {
    cuerpo = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, mensaje: "No pudimos leer la solicitud." },
      { status: 400 },
    )
  }

  const resultado = solicitudCitaSchema.safeParse(cuerpo)

  if (!resultado.success) {
    const errores: Record<string, string> = {}
    for (const problema of resultado.error.issues) {
      const campo = String(problema.path[0] ?? "form")
      errores[campo] ??= problema.message
    }
    return NextResponse.json(
      { ok: false, mensaje: "Revisa los datos marcados.", errores },
      { status: 422 },
    )
  }

  // Trampa anti-spam: se responde 200 para no darle señal al robot.
  if (resultado.data.website) {
    return NextResponse.json({ ok: true, entregada: false })
  }

  const resumen = resumenSolicitud(resultado.data)
  const entregada = await entregar(resumen, resultado.data)

  return NextResponse.json({ ok: true, entregada })
}
