"use client"

import { ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroProps {
  eyebrow?: string
  eyebrowHref?: string
  title: string
  subtitle: string
  ctaLabel?: string
  ctaHref?: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  /** Contenido opcional bajo los botones (p. ej. la tarjeta de la fachada). */
  children?: React.ReactNode
}

export function Hero({
  eyebrow = "Notaría Pública No. 97",
  eyebrowHref = "#servicios",
  title,
  subtitle,
  ctaLabel = "Agendar visita",
  ctaHref = "#agendar",
  secondaryCtaLabel,
  secondaryCtaHref,
  children,
}: HeroProps) {
  return (
    <section
      id="hero"
      className="relative mx-auto w-full pt-28 sm:pt-32 md:pt-40 px-5 text-center sm:px-6 md:px-8
      min-h-[38rem] sm:min-h-[calc(100vh-40px)] overflow-hidden
      bg-[linear-gradient(to_bottom,var(--brand-ivory),var(--background)_50%,color-mix(in_oklab,var(--brand-brass-soft)_55%,var(--background))_92%)]
      dark:bg-[linear-gradient(to_bottom,var(--background),var(--background)_40%,color-mix(in_oklab,var(--brand-wine-deep)_45%,var(--background))_94%)]
      rounded-b-xl"
    >
      {/* Retícula de fondo — evoca el papel pautado de un protocolo notarial */}
      <div
        aria-hidden="true"
        className="absolute -z-10 inset-0 opacity-80 h-[600px] w-full
        bg-[linear-gradient(to_right,color-mix(in_oklab,var(--brand-brass)_16%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--brand-brass)_16%,transparent)_1px,transparent_1px)]
        dark:bg-[linear-gradient(to_right,color-mix(in_oklab,var(--brand-brass)_14%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--brand-brass)_14%,transparent)_1px,transparent_1px)]
        bg-[size:6rem_5rem]
        [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"
      />

      {/* Halo radial inferior */}
      <div
        aria-hidden="true"
        className="absolute -z-10 left-1/2 top-[calc(100%-90px)] lg:top-[calc(100%-150px)]
        h-[500px] w-[700px] md:h-[500px] md:w-[1100px] lg:h-[750px] lg:w-[140%]
        -translate-x-1/2 rounded-[100%]
        bg-[radial-gradient(closest-side,var(--background)_82%,var(--brand-brass))]
        dark:bg-[radial-gradient(closest-side,var(--background)_82%,var(--brand-wine))]
        animate-fade-up"
      />

      {/* Antetítulo */}
      {eyebrow && (
        <a href={eyebrowHref} className="group inline-block">
          <span
            className="text-xs sm:text-sm text-wine dark:text-brass font-sans mx-auto px-5 py-2
            bg-gradient-to-tr from-brass/10 via-brass/5 to-transparent
            border border-brass/35 dark:border-brass/25
            rounded-full w-fit tracking-[0.12em] sm:tracking-[0.2em] uppercase flex items-center justify-center text-center
            transition-colors duration-300 group-hover:border-brass/60"
          >
            {eyebrow}
            <ChevronRight className="inline w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
      )}

      {/* Título */}
      {/*
        Color sólido a propósito. Antes el título era texto transparente con un
        degradado recortado (`bg-clip-text`): bonito, pero si el degradado no
        pinta el texto desaparece por completo. Con un color plano siempre se
        lee, y el contraste sobre el fondo marfil es amplio.
      */}
      <h1
        className="animate-fade-in mx-auto max-w-5xl -translate-y-2 text-balance
        py-5 text-[2rem] font-semibold leading-[1.08] tracking-tight
        text-wine-deep opacity-0 sm:py-6 sm:text-5xl md:text-6xl lg:text-7xl
        dark:text-ivory"
      >
        {title}
      </h1>

      {/* Subtítulo */}
      <p
        className="animate-fade-in mx-auto mb-8 max-w-2xl -translate-y-2 text-balance
        text-[0.95rem] leading-relaxed tracking-normal text-muted-foreground
        opacity-0 sm:mb-10 sm:text-base md:text-lg"
      >
        {subtitle}
      </p>

      {/* Llamados a la acción */}
      {(ctaLabel || secondaryCtaLabel) && (
        <div className="relative z-20 flex flex-col sm:flex-row items-center justify-center gap-3">
          {ctaLabel && (
            <Button
              asChild
              size="xl"
              className="w-full sm:w-auto sm:min-w-52 font-sans tracking-tight text-center"
            >
              <a href={ctaHref}>{ctaLabel}</a>
            </Button>
          )}
          {secondaryCtaLabel && secondaryCtaHref && (
            <Button
              asChild
              size="xl"
              variant="outline"
              className="w-full sm:w-auto sm:min-w-52 border-wine/25 bg-background/70 backdrop-blur-sm font-sans tracking-tight hover:bg-wine/5 hover:text-wine"
            >
              <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
            </Button>
          )}
        </div>
      )}

      {/* Contenido bajo los botones */}
      {children && (
        <div className="animate-fade-up relative z-10 mt-10 opacity-0 sm:mt-14">
          {children}
        </div>
      )}

      {/* Degradado de cierre hacia la siguiente sección */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24
        bg-[linear-gradient(to_top,var(--background),transparent)]"
      />
    </section>
  )
}
