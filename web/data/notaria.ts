/**
 * Fuente única de verdad del sitio.
 * Todo el contenido editable vive aquí: cambiar un dato aquí lo cambia en
 * todas las secciones, en los metadatos SEO y en el JSON-LD.
 *
 * Datos verificados en directorios notariales públicos y en el perfil de
 * Google Maps del despacho (ago. 2026). Ver README.md → "Fuentes".
 */

export const notaria = {
  numero: 97,
  nombre: "Notaría Pública No. 97",
  nombreCorto: "Notaría 97",
  titular: {
    nombre: "Lic. Jorge Luis Núñez Aguirre",
    cargo: "Notario Público Titular",
    // Confirmar y ajustar antes de publicar.
    semblanza:
      "Titular de la Notaría Pública No. 97 del Distrito Notarial de Saltillo. " +
      "Su ejercicio se rige por la Ley del Notariado del Estado de Coahuila de Zaragoza, " +
      "con especial atención en materia inmobiliaria, sucesoria y corporativa.",
  },
  distrito: "Distrito Notarial de Saltillo",
  estado: "Coahuila de Zaragoza",

  contacto: {
    telefono: "844 485 0344",
    telefonoE164: "+528444850344",
    // El despacho publica este correo en directorios notariales.
    email: "notaria97trc@outlook.com",
    // Deja `null` si el despacho no atiende por WhatsApp: el sitio oculta el botón.
    whatsapp: "+528444850344",
    sitio: "https://notariapublica97.com.mx",
  },

  direccion: {
    calle: "C. Cuba 198",
    colonia: "Los Álamos",
    cp: "25210",
    ciudad: "Saltillo",
    estado: "Coahuila",
    pais: "MX",
    completa: "C. Cuba 198, Los Álamos, 25210 Saltillo, Coah.",
    plusCode: "F2CG+G6 Saltillo, Coahuila de Zaragoza",
    coords: { lat: 25.4713324, lng: -100.9744508 },
    mapsUrl:
      "https://www.google.com/maps/place/Notar%C3%ADa+P%C3%BAblica+No.+97/@25.4713372,-100.9770257,17z",
    comoLlegar:
      "https://www.google.com/maps/dir/?api=1&destination=25.4713324,-100.9744508",
  },

  /**
   * Horario de atención al público.
   * Verificar con el despacho antes de publicar: Google reporta cierre a las 19:00 h.
   */
  horario: [
    { dias: "Lunes a viernes", horas: "9:00 – 14:00 h · 16:00 – 19:00 h" },
    { dias: "Sábado", horas: "9:00 – 13:00 h" },
    { dias: "Domingo", horas: "Cerrado" },
  ],
  /** Formato ISO para JSON-LD (schema.org openingHours). */
  horarioISO: ["Mo-Fr 09:00-14:00", "Mo-Fr 16:00-19:00", "Sa 09:00-13:00"],

  redes: {
    facebook: "https://www.facebook.com/NotariaPublica97/",
    x: "https://x.com/notaria97",
  },
} as const

export type Notaria = typeof notaria

/* -------------------------------------------------------------------------- */
/*  Servicios                                                                  */
/* -------------------------------------------------------------------------- */

export type Servicio = {
  slug: string
  titulo: string
  resumen: string
  icono: IconoServicio
  tramites: string[]
  /** Documentos que conviene traer a la primera cita. */
  requisitos: string[]
}

export type IconoServicio =
  | "inmobiliario"
  | "corporativo"
  | "sucesorio"
  | "familiar"
  | "certificaciones"
  | "poderes"

export const servicios: Servicio[] = [
  {
    slug: "inmobiliario",
    titulo: "Inmobiliario",
    resumen:
      "Compraventa, escrituración y garantías sobre inmuebles, con revisión previa del antecedente registral.",
    icono: "inmobiliario",
    tramites: [
      "Compraventa de inmuebles",
      "Escrituración de propiedad",
      "Donación de inmuebles",
      "Hipotecas y gravámenes",
      "Cancelación de hipoteca",
      "Constitución de régimen en condominio",
    ],
    requisitos: [
      "Escritura o título de propiedad",
      "Identificación oficial vigente de las partes",
      "CURP y constancia de situación fiscal (RFC)",
      "Boleta predial y recibo de agua al corriente",
      "Acta de matrimonio, si aplica",
    ],
  },
  {
    slug: "sucesorio",
    titulo: "Testamentos y sucesiones",
    resumen:
      "Otorgamiento de testamento público abierto y tramitación de sucesiones testamentarias e intestamentarias por vía notarial.",
    icono: "sucesorio",
    tramites: [
      "Testamento público abierto",
      "Adjudicación por herencia",
      "Sucesión testamentaria",
      "Sucesión intestamentaria",
      "Aceptación y repudio de herencia",
      "Inventario y avalúo de bienes",
    ],
    requisitos: [
      "Identificación oficial vigente",
      "CURP y acta de nacimiento",
      "Datos generales de herederos y albacea",
      "Acta de defunción, en caso de sucesión",
      "Documentos de los bienes que integran el acervo",
    ],
  },
  {
    slug: "corporativo",
    titulo: "Corporativo y mercantil",
    resumen:
      "Constitución y vida societaria de empresas: estatutos, asambleas, reestructuras y representación legal.",
    icono: "corporativo",
    tramites: [
      "Constitución de sociedades",
      "Actas de asamblea",
      "Reformas de estatutos",
      "Fusiones y escisiones",
      "Aumentos y reducciones de capital",
      "Protocolización de actas",
    ],
    requisitos: [
      "Identificación oficial de socios y representantes",
      "CURP y RFC de cada socio",
      "Autorización de denominación ante la Secretaría de Economía",
      "Domicilio fiscal de la sociedad",
      "Comprobante de domicilio reciente",
    ],
  },
  {
    slug: "familiar",
    titulo: "Familiar y patrimonial",
    resumen:
      "Actos que ordenan el patrimonio familiar y dan certeza a los acuerdos entre cónyuges y descendientes.",
    icono: "familiar",
    tramites: [
      "Capitulaciones matrimoniales",
      "Convenio de divorcio voluntario",
      "Reconocimiento de hijos",
      "Constitución de patrimonio familiar",
      "Declaración patrimonial",
      "Cambio de régimen matrimonial",
    ],
    requisitos: [
      "Identificación oficial vigente de ambas partes",
      "Acta de matrimonio",
      "Actas de nacimiento de los hijos, si aplica",
      "CURP de los comparecientes",
      "Relación de bienes, cuando corresponda",
    ],
  },
  {
    slug: "poderes",
    titulo: "Poderes y representación",
    resumen:
      "Otorgamiento, sustitución y revocación de poderes generales y especiales para personas físicas y morales.",
    icono: "poderes",
    tramites: [
      "Poder general para pleitos y cobranzas",
      "Poder para actos de administración",
      "Poder para actos de dominio",
      "Poderes mercantiles",
      "Poder especial y sustitución de poder",
      "Revocación de poder",
    ],
    requisitos: [
      "Identificación oficial del otorgante y del apoderado",
      "CURP de ambas partes",
      "Acta constitutiva y poder del representante, si es persona moral",
      "Precisar con claridad las facultades a otorgar",
    ],
  },
  {
    slug: "certificaciones",
    titulo: "Fe pública y certificaciones",
    resumen:
      "Constancia notarial de hechos, documentos y firmas, con valor probatorio pleno ante autoridades y terceros.",
    icono: "certificaciones",
    tramites: [
      "Fe de hechos",
      "Certificación de documentos",
      "Ratificación de firmas",
      "Cotejo de copias",
      "Notificaciones e interpelaciones notariales",
      "Avisos notariales",
    ],
    requisitos: [
      "Identificación oficial vigente",
      "Documento original a certificar o cotejar",
      "Ubicación y fecha, tratándose de fe de hechos",
    ],
  },
]

/* -------------------------------------------------------------------------- */
/*  Proceso                                                                    */
/* -------------------------------------------------------------------------- */

export const proceso = [
  {
    paso: "01",
    titulo: "Agenda tu visita",
    texto:
      "Elige el trámite, el día y el horario que te acomoden. Confirmamos tu cita por teléfono o correo el mismo día hábil.",
  },
  {
    paso: "02",
    titulo: "Revisión del expediente",
    texto:
      "Revisamos tu documentación y te entregamos por escrito los requisitos faltantes, los tiempos y el costo estimado.",
  },
  {
    paso: "03",
    titulo: "Firma ante notario",
    texto:
      "Leemos el instrumento, resolvemos tus dudas y se firma. Todo acto se explica en lenguaje claro antes de otorgarlo.",
  },
  {
    paso: "04",
    titulo: "Trámite y entrega",
    texto:
      "Damos seguimiento ante el Registro Público y las autoridades fiscales hasta entregarte tu testimonio inscrito.",
  },
] as const

/* -------------------------------------------------------------------------- */
/*  Preguntas frecuentes                                                       */
/* -------------------------------------------------------------------------- */

export const faqs = [
  {
    pregunta: "¿Necesito cita previa para ser atendido?",
    respuesta:
      "No es obligatoria, pero sí recomendable. Con cita previa el expediente se revisa antes de tu llegada y la consulta rinde mucho más. Puedes agendarla desde este sitio o al " +
      notaria.contacto.telefono + ".",
  },
  {
    pregunta: "¿Cuánto cuesta un trámite notarial?",
    respuesta:
      "El honorario se calcula conforme al arancel de notarios del Estado de Coahuila y depende del tipo de acto y del valor de la operación. A ese honorario se suman impuestos, derechos registrales y gastos. En la primera visita te entregamos un presupuesto por escrito, sin costo.",
  },
  {
    pregunta: "¿Qué documentos debo llevar a mi primera cita?",
    respuesta:
      "Como mínimo, identificación oficial vigente, CURP y constancia de situación fiscal. Cada trámite tiene requisitos adicionales que puedes consultar en la sección de servicios de este sitio; al confirmar tu cita te enviamos la lista completa.",
  },
  {
    pregunta: "¿Cuánto tarda una escrituración?",
    respuesta:
      "Con la documentación completa y los certificados en orden, una compraventa suele firmarse en dos a tres semanas. La inscripción ante el Registro Público añade el plazo que fije la oficina registral.",
  },
  {
    pregunta: "¿Por qué conviene hacer testamento?",
    respuesta:
      "Es el acto más económico y el que más conflictos evita. Permite decidir el destino de tu patrimonio, designar albacea y ahorrar a tu familia un juicio sucesorio. Puede modificarse las veces que quieras; siempre vale el más reciente.",
  },
  {
    pregunta: "¿Puedo firmar si no me encuentro en Saltillo?",
    respuesta:
      "Sí. Puedes otorgar un poder ante notario de tu ciudad para que un apoderado firme por ti, o coordinar la firma por instrumento fuera de protocolo. Cuéntanos tu caso y te indicamos la vía más conveniente.",
  },
] as const
