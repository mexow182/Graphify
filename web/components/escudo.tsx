import { cn } from "@/lib/utils"

/**
 * Marca del despacho: sello notarial estilizado con el número 97.
 * Hereda el color del texto (`currentColor`), así que funciona en claro,
 * oscuro y sobre fondo vino sin necesidad de variantes.
 */
export function Escudo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {/* Anillo exterior dentado, como el de un sello de lacre */}
      <circle
        cx="24"
        cy="24"
        r="22"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeDasharray="2.2 2.4"
        opacity="0.6"
      />
      <circle cx="24" cy="24" r="18.5" stroke="currentColor" strokeWidth="1.6" />
      {/* Columna: la balanza y el fuste evocan el acto jurídico */}
      <path
        d="M24 12.5v23M15.5 35.5h17M17.5 16.5h13"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M18.6 16.8 15.6 23h6l-3-6.2ZM29.4 16.8 26.4 23h6l-3-6.2Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="32.6"
        textAnchor="middle"
        fontSize="9.5"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontWeight="600"
        fill="currentColor"
      >
        97
      </text>
    </svg>
  )
}
