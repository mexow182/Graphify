"use client"

import * as React from "react"
import {
  CalendarCheck,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { SectionHeading } from "@/components/ui/section-heading"
import { notaria, servicios } from "@/data/notaria"
import {
  DIAS_DE_ANTICIPACION,
  esDiaHabil,
  fechaLegible,
  fechaLimite,
  hoyEnSaltillo,
  horariosDe,
} from "@/lib/agenda"

type Estado = "inicial" | "enviando" | "enviado"
type Errores = Record<string, string>

const CAMPOS_VACIOS = {
  nombre: "",
  telefono: "",
  email: "",
  servicio: "",
  fecha: "",
  hora: "",
  mensaje: "",
  website: "",
}

export function Agendar() {
  const [campos, setCampos] = React.useState(CAMPOS_VACIOS)
  const [errores, setErrores] = React.useState<Errores>({})
  const [estado, setEstado] = React.useState<Estado>("inicial")
  const [avisoGeneral, setAvisoGeneral] = React.useState<string | null>(null)
  const confirmacionRef = React.useRef<HTMLDivElement>(null)

  // Se calculan en el cliente para que el rango siempre parta del día actual
  const [rango, setRango] = React.useState({ min: "", max: "" })
  React.useEffect(() => {
    setRango({ min: hoyEnSaltillo(), max: fechaLimite() })
  }, [])

  const horariosDelDia = campos.fecha ? horariosDe(campos.fecha) : []
  const fechaSinAtencion = Boolean(campos.fecha) && !esDiaHabil(campos.fecha)

  function actualizar(campo: keyof typeof CAMPOS_VACIOS, valor: string) {
    setCampos((previos) => {
      const siguientes = { ...previos, [campo]: valor }
      // Al cambiar de día, el horario elegido puede dejar de existir
      if (campo === "fecha" && !horariosDe(valor).includes(previos.hora)) {
        siguientes.hora = ""
      }
      return siguientes
    })
    setErrores((previos) => {
      if (!previos[campo]) return previos
      const { [campo]: _descartado, ...resto } = previos
      return resto
    })
  }

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setEstado("enviando")
    setAvisoGeneral(null)
    setErrores({})

    try {
      const respuesta = await fetch("/api/agendar", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(campos),
      })
      const datos = await respuesta.json()

      if (!respuesta.ok || !datos.ok) {
        setErrores(datos.errores ?? {})
        setAvisoGeneral(
          datos.mensaje ??
            "No pudimos enviar tu solicitud. Inténtalo de nuevo o llámanos.",
        )
        setEstado("inicial")
        return
      }

      setEstado("enviado")
      // Lleva el foco a la confirmación, también para lectores de pantalla
      requestAnimationFrame(() => confirmacionRef.current?.focus())
    } catch {
      setAvisoGeneral(
        "Hubo un problema de conexión. Inténtalo de nuevo o llámanos al " +
          notaria.contacto.telefono +
          ".",
      )
      setEstado("inicial")
    }
  }

  const servicioElegido = servicios.find((s) => s.slug === campos.servicio)

  const mensajeWhatsApp = encodeURIComponent(
    `Hola, solicité una cita en la Notaría 97 desde el sitio web.\n` +
      `Nombre: ${campos.nombre}\n` +
      `Trámite: ${servicioElegido?.titulo ?? "Por definir"}\n` +
      (campos.fecha ? `Fecha: ${fechaLegible(campos.fecha)} a las ${campos.hora} h` : ""),
  )

  /* ---------------------------------------------------------------------- */
  /*  Confirmación                                                           */
  /* ---------------------------------------------------------------------- */

  if (estado === "enviado") {
    return (
      <SeccionAgendar>
        <div
          ref={confirmacionRef}
          tabIndex={-1}
          role="status"
          aria-live="polite"
          className="mx-auto max-w-xl rounded-xl border border-brass/40 bg-card p-8 text-center shadow-sm focus:outline-none sm:p-10"
        >
          <CheckCircle2
            className="mx-auto h-14 w-14 text-wine dark:text-brass"
            aria-hidden="true"
          />
          <h3 className="mt-5 text-2xl font-semibold">Solicitud recibida</h3>

          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Gracias, {campos.nombre.split(" ")[0]}. Registramos tu solicitud
            {campos.fecha && (
              <>
                {" "}para el{" "}
                <strong className="font-medium text-foreground">
                  {fechaLegible(campos.fecha)} a las {campos.hora} h
                </strong>
              </>
            )}
            . El despacho te confirmará la cita por teléfono o correo el mismo
            día hábil.
          </p>

          <p className="mt-4 text-sm text-muted-foreground">
            La cita queda en firme hasta que la notaría la confirme. Si tu
            asunto es urgente, escríbenos o llámanos directamente.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {notaria.contacto.whatsapp && (
              <Button asChild size="lg">
                <a
                  href={`https://wa.me/${notaria.contacto.whatsapp.replace(/\D/g, "")}?text=${mensajeWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="mr-2 h-4 w-4" aria-hidden="true" />
                  Continuar por WhatsApp
                </a>
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href={`tel:${notaria.contacto.telefonoE164}`}>
                <Phone className="mr-2 h-4 w-4" aria-hidden="true" />
                {notaria.contacto.telefono}
              </a>
            </Button>
          </div>

          <button
            type="button"
            onClick={() => {
              setCampos(CAMPOS_VACIOS)
              setEstado("inicial")
            }}
            className="mt-7 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Agendar otra visita
          </button>
        </div>
      </SeccionAgendar>
    )
  }

  /* ---------------------------------------------------------------------- */
  /*  Formulario                                                             */
  /* ---------------------------------------------------------------------- */

  return (
    <SeccionAgendar>
      <form
        onSubmit={enviar}
        noValidate
        className="mx-auto max-w-2xl rounded-xl border border-border bg-card p-7 shadow-sm sm:p-9"
      >
        {avisoGeneral && (
          <p
            role="alert"
            className="mb-6 rounded-md border border-destructive/40 bg-destructive/8 px-4 py-3 text-sm text-destructive"
          >
            {avisoGeneral}
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <Campo
            id="nombre"
            etiqueta="Nombre completo"
            error={errores.nombre}
            requerido
            className="sm:col-span-2"
          >
            <Input
              id="nombre"
              name="nombre"
              autoComplete="name"
              placeholder="María Fernanda Ramos Gutiérrez"
              value={campos.nombre}
              onChange={(e) => actualizar("nombre", e.target.value)}
              aria-invalid={Boolean(errores.nombre)}
              aria-describedby={errores.nombre ? "nombre-error" : undefined}
              required
            />
          </Campo>

          <Campo
            id="telefono"
            etiqueta="Teléfono"
            error={errores.telefono}
            requerido
          >
            <Input
              id="telefono"
              name="telefono"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="844 123 4567"
              value={campos.telefono}
              onChange={(e) => actualizar("telefono", e.target.value)}
              aria-invalid={Boolean(errores.telefono)}
              aria-describedby={errores.telefono ? "telefono-error" : undefined}
              required
            />
          </Campo>

          <Campo
            id="email"
            etiqueta="Correo electrónico"
            error={errores.email}
            ayuda="Opcional"
          >
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={campos.email}
              onChange={(e) => actualizar("email", e.target.value)}
              aria-invalid={Boolean(errores.email)}
              aria-describedby={errores.email ? "email-error" : undefined}
            />
          </Campo>

          <Campo
            id="servicio"
            etiqueta="Trámite"
            error={errores.servicio}
            requerido
            className="sm:col-span-2"
          >
            <Select
              id="servicio"
              name="servicio"
              value={campos.servicio}
              onChange={(e) => actualizar("servicio", e.target.value)}
              aria-invalid={Boolean(errores.servicio)}
              aria-describedby={errores.servicio ? "servicio-error" : undefined}
              required
            >
              <option value="">Elige el trámite que necesitas…</option>
              {servicios.map((servicio) => (
                <option key={servicio.slug} value={servicio.slug}>
                  {servicio.titulo}
                </option>
              ))}
            </Select>
          </Campo>

          <Campo id="fecha" etiqueta="Fecha" error={errores.fecha} requerido>
            <Input
              id="fecha"
              name="fecha"
              type="date"
              min={rango.min || undefined}
              max={rango.max || undefined}
              value={campos.fecha}
              onChange={(e) => actualizar("fecha", e.target.value)}
              aria-invalid={Boolean(errores.fecha) || fechaSinAtencion}
              aria-describedby={
                errores.fecha || fechaSinAtencion ? "fecha-error" : undefined
              }
              required
            />
          </Campo>

          <Campo id="hora" etiqueta="Horario" error={errores.hora} requerido>
            <Select
              id="hora"
              name="hora"
              value={campos.hora}
              onChange={(e) => actualizar("hora", e.target.value)}
              disabled={horariosDelDia.length === 0}
              aria-invalid={Boolean(errores.hora)}
              aria-describedby={errores.hora ? "hora-error" : undefined}
              required
            >
              <option value="">
                {campos.fecha
                  ? horariosDelDia.length > 0
                    ? "Elige un horario…"
                    : "Sin atención ese día"
                  : "Elige primero una fecha"}
              </option>
              {horariosDelDia.map((hora) => (
                <option key={hora} value={hora}>
                  {hora} h
                </option>
              ))}
            </Select>
          </Campo>

          {fechaSinAtencion && !errores.fecha && (
            <p
              id="fecha-error"
              className="-mt-2 text-sm text-destructive sm:col-span-2"
            >
              El {fechaLegible(campos.fecha)} no hay atención al público. Elige
              otro día, por favor.
            </p>
          )}

          <Campo
            id="mensaje"
            etiqueta="Cuéntanos brevemente tu caso"
            error={errores.mensaje}
            ayuda="Opcional"
            className="sm:col-span-2"
          >
            <Textarea
              id="mensaje"
              name="mensaje"
              rows={4}
              maxLength={1000}
              placeholder="Por ejemplo: quiero escriturar una casa que compré en 2019 en la colonia República…"
              value={campos.mensaje}
              onChange={(e) => actualizar("mensaje", e.target.value)}
              aria-invalid={Boolean(errores.mensaje)}
              aria-describedby="mensaje-ayuda"
            />
            <p id="mensaje-ayuda" className="mt-2 text-xs text-muted-foreground">
              Nos ayuda a preparar tu expediente antes de la cita.
            </p>
          </Campo>
        </div>

        {/* Trampa anti-spam: oculta a la vista y a los lectores de pantalla */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">No llenes este campo</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={campos.website}
            onChange={(e) => actualizar("website", e.target.value)}
          />
        </div>

        {/* Requisitos del trámite elegido */}
        {servicioElegido && (
          <div className="mt-6 rounded-lg border border-brass/30 bg-brass/5 p-5">
            <p className="text-sm font-medium">
              Ten a la mano para tu cita de {servicioElegido.titulo.toLowerCase()}:
            </p>
            <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
              {servicioElegido.requisitos.map((requisito) => (
                <li key={requisito} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-brass"
                  />
                  {requisito}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Si te falta alguno, agenda de todos modos: en la cita te
              orientamos sobre cómo obtenerlo.
            </p>
          </div>
        )}

        <Button
          type="submit"
          size="xl"
          disabled={estado === "enviando"}
          className="mt-7 w-full"
        >
          {estado === "enviando" ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Enviando…
            </>
          ) : (
            <>
              <CalendarCheck className="mr-2 h-4 w-4" aria-hidden="true" />
              Solicitar cita
            </>
          )}
        </Button>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          Usamos tus datos únicamente para contactarte sobre esta solicitud. La
          cita queda confirmada cuando el despacho responde.
        </p>
      </form>
    </SeccionAgendar>
  )
}

/* -------------------------------------------------------------------------- */
/*  Auxiliares                                                                 */
/* -------------------------------------------------------------------------- */

function SeccionAgendar({ children }: { children: React.ReactNode }) {
  return (
    <section
      id="agendar"
      className="scroll-mt-24 border-y border-border/70 bg-secondary/40 py-14 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Agenda tu visita"
          title="Elige el día y la hora que te acomoden"
          description={`Atendemos con cita para que tu asunto se revise antes de que llegues. También puedes llamarnos al ${notaria.contacto.telefono}.`}
        />
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}

function Campo({
  id,
  etiqueta,
  error,
  ayuda,
  requerido,
  className,
  children,
}: {
  id: string
  etiqueta: string
  error?: string
  ayuda?: string
  requerido?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex min-h-5 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <Label htmlFor={id}>
          {etiqueta}
          {requerido && (
            <span className="ml-1 text-destructive" aria-hidden="true">
              *
            </span>
          )}
        </Label>
        {ayuda && !error && (
          <span className="text-xs text-muted-foreground">{ayuda}</span>
        )}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
