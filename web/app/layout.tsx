import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"

import { notaria } from "@/data/notaria"

import "./globals.css"

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
})

const body = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body",
  display: "swap",
})

const SITIO = notaria.contacto.sitio

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: {
    default: `${notaria.nombre} — ${notaria.direccion.ciudad}, ${notaria.direccion.estado}`,
    template: `%s · ${notaria.nombre}`,
  },
  description:
    "Notaría Pública No. 97 en Saltillo, Coahuila. Escrituración, compraventa, testamentos, sucesiones, constitución de sociedades y certificaciones. Agenda tu visita en línea.",
  keywords: [
    "notaría Saltillo",
    "notaría pública 97",
    "notario Saltillo",
    "escrituración Saltillo",
    "testamento Saltillo",
    "compraventa de inmuebles Coahuila",
    "constitución de sociedades Saltillo",
    "Jorge Luis Núñez Aguirre",
  ],
  authors: [{ name: notaria.nombre }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: SITIO,
    siteName: notaria.nombre,
    title: `${notaria.nombre} — Saltillo, Coahuila`,
    description:
      "Fe pública en Saltillo: escrituración, testamentos, sociedades y certificaciones. Agenda tu visita en línea.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@notaria97",
    title: `${notaria.nombre} — Saltillo, Coahuila`,
    description:
      "Fe pública en Saltillo: escrituración, testamentos, sociedades y certificaciones.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#241a1c" },
  ],
}

/**
 * Datos estructurados para buscadores.
 * No se declara `aggregateRating`: publicar una calificación sin reseñas
 * verificadas incumple las políticas de datos estructurados de Google.
 */
const datosEstructurados = {
  "@context": "https://schema.org",
  "@type": ["LegalService", "Notary"],
  name: notaria.nombre,
  url: SITIO,
  telephone: notaria.contacto.telefonoE164,
  email: notaria.contacto.email,
  image: `${SITIO}/fachada-notaria-97.svg`,
  priceRange: "$$",
  currenciesAccepted: "MXN",
  areaServed: {
    "@type": "AdministrativeArea",
    name: `${notaria.direccion.ciudad}, ${notaria.estado}`,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: notaria.direccion.calle,
    addressLocality: notaria.direccion.ciudad,
    addressRegion: notaria.direccion.estado,
    postalCode: notaria.direccion.cp,
    addressCountry: notaria.direccion.pais,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: notaria.direccion.coords.lat,
    longitude: notaria.direccion.coords.lng,
  },
  openingHours: notaria.horarioISO,
  founder: {
    "@type": "Person",
    name: notaria.titular.nombre,
    jobTitle: notaria.titular.cargo,
  },
  sameAs: [notaria.redes.facebook, notaria.redes.x],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(datosEstructurados),
          }}
        />
      </body>
    </html>
  )
}
