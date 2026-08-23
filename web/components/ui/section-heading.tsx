import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: "center" | "left"
  className?: string
}

/** Encabezado común a todas las secciones: mantiene el ritmo tipográfico. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centrado = align === "center"

  return (
    <div
      className={cn(
        "max-w-2xl",
        centrado ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-wine dark:text-brass">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={cn("rule-brass mt-5 h-px w-24", centrado && "mx-auto")}
      />
      {description && (
        <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}
