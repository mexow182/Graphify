import { Hero } from "@/components/ui/hero-1"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BarraMovil } from "@/components/barra-movil"
import { Agendar } from "@/components/sections/agendar"
import { Contacto } from "@/components/sections/contacto"
import { Fachada } from "@/components/sections/fachada"
import { Preguntas } from "@/components/sections/preguntas"
import { Proceso } from "@/components/sections/proceso"
import { Servicios } from "@/components/sections/servicios"
import { Testimonios } from "@/components/sections/testimonios"
import { Distintivos } from "@/components/sections/distintivos"
import { notaria } from "@/data/notaria"

export default function Inicio() {
  return (
    <>
      <SiteHeader />

      <main id="contenido">
        <Hero
          eyebrow={`${notaria.nombre} · Saltillo`}
          title="Certeza jurídica para las decisiones que importan"
          subtitle="Escrituración, testamentos, sociedades y certificaciones en Saltillo. Te explicamos cada acto en lenguaje claro antes de que firmes."
          ctaLabel="Agendar visita"
          ctaHref="#agendar"
          secondaryCtaLabel={`Llamar ${notaria.contacto.telefono}`}
          secondaryCtaHref={`tel:${notaria.contacto.telefonoE164}`}
        >
          <Distintivos />
        </Hero>

        <Servicios />
        <Fachada />
        <Proceso />
        <Testimonios />
        <Agendar />
        <Preguntas />
        <Contacto />
      </main>

      <SiteFooter />
      <BarraMovil />
    </>
  )
}
