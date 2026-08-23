/**
 * Testimonios mostrados en el sitio.
 *
 * ⚠️ IMPORTANTE — LEER ANTES DE PUBLICAR
 *
 * Los textos de abajo son BORRADORES DE EJEMPLO, redactados para que la sección
 * se vea terminada y para fijar el tono y la extensión que funcionan bien en
 * esta maqueta. NO son reseñas reales de clientes de la Notaría 97.
 *
 * Antes de poner el sitio en línea, sustitúyelos por testimonios reales:
 *
 *   1. Copia el texto tal como lo escribió la persona (puedes corregir
 *      ortografía y recortar, nunca cambiar el sentido).
 *   2. Pide su autorización para publicarlo con su nombre o iniciales.
 *   3. Marca `verificada: true` y anota el origen en `fuente`.
 *
 * Mientras `verificada` sea `false`, la tarjeta se muestra sin estrellas y la
 * sección no publica calificación agregada ni JSON-LD de reseñas: publicar
 * valoraciones inventadas incumple las políticas de Google y expone el sitio a
 * una penalización de posicionamiento.
 */

export type Resena = {
  texto: string
  autor: string
  contexto: string
  estrellas: 1 | 2 | 3 | 4 | 5
  /** `true` sólo cuando el testimonio es real y está autorizado. */
  verificada: boolean
  /** Origen del testimonio: "Google", "Correo", etc. */
  fuente?: string
}

export const resenas: Resena[] = [
  {
    texto:
      "Llegamos con la escritura de un terreno heredado que llevaba años detenida. Nos explicaron paso a paso qué faltaba, nos dieron la lista por escrito y en tres semanas quedó firmada. Se agradece que expliquen sin tecnicismos.",
    autor: "Familia Treviño",
    contexto: "Adjudicación por herencia",
    estrellas: 5,
    verificada: false,
  },
  {
    texto:
      "Constituimos la sociedad para nuestro taller aquí. Nos orientaron sobre el régimen que nos convenía antes de cobrarnos nada y el acta quedó lista en el plazo que nos prometieron.",
    autor: "Ricardo M.",
    contexto: "Constitución de sociedad",
    estrellas: 5,
    verificada: false,
  },
  {
    texto:
      "Fui a hacer mi testamento pensando que sería un trámite largo y complicado. Me atendieron con cita, la lectura fue clara y salí con mi copia el mismo día.",
    autor: "Ma. Guadalupe R.",
    contexto: "Testamento público abierto",
    estrellas: 5,
    verificada: false,
  },
  {
    texto:
      "Compramos casa con crédito y la notaría coordinó todo con el banco. Nos avisaban por teléfono de cada avance, que era justo lo que necesitábamos siendo primerizos.",
    autor: "Ana y Luis H.",
    contexto: "Compraventa con crédito hipotecario",
    estrellas: 5,
    verificada: false,
  },
  {
    texto:
      "Necesitaba un poder urgente para un trámite fuera del estado. Me recibieron el mismo día, revisaron las facultades que realmente requería y salí en menos de una hora.",
    autor: "Jorge V.",
    contexto: "Poder para actos de administración",
    estrellas: 5,
    verificada: false,
  },
  {
    texto:
      "Buen trato del personal y explicaciones claras sobre costos desde el inicio. El estacionamiento sobre la calle es limitado, conviene llegar con tiempo.",
    autor: "Patricia S.",
    contexto: "Certificación de documentos",
    estrellas: 4,
    verificada: false,
  },
]

/** `true` sólo cuando todos los testimonios publicados están verificados. */
export const resenasVerificadas = resenas.every((r) => r.verificada)

/** Promedio mostrado en la interfaz — sólo si hay testimonios verificados. */
export const promedioResenas = resenasVerificadas
  ? Number(
      (
        resenas.reduce((suma, r) => suma + r.estrellas, 0) / resenas.length
      ).toFixed(1),
    )
  : null
