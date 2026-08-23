# Sitio web — Notaría Pública No. 97

Sitio de una sola página para la **Notaría Pública No. 97** de Saltillo,
Coahuila (Lic. Jorge Luis Núñez Aguirre), con agenda de citas en línea.

Construido con **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS 4** y
la estructura de componentes de **shadcn/ui**.

## Puesta en marcha

```sh
cd web
npm install
npm run dev          # http://localhost:3000
```

| Script | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Sirve la compilación de producción |
| `npm run typecheck` | Revisa los tipos sin compilar |
| `npm run optimize:image -- <ruta>` | Optimiza la foto de la fachada |

## Estructura

```
web/
├── app/
│   ├── layout.tsx           metadatos SEO, tipografías y JSON-LD
│   ├── page.tsx             composición de la página
│   ├── globals.css          sistema de diseño (paleta, tipografía, animaciones)
│   ├── icon.svg             favicon
│   ├── robots.ts            robots.txt
│   ├── sitemap.ts           sitemap.xml
│   └── api/agendar/route.ts recepción de solicitudes de cita
├── components/
│   ├── ui/                  primitivas de shadcn (button, input, select…)
│   ├── sections/            secciones de la página
│   ├── site-header.tsx      cabecera fija con menú móvil
│   ├── site-footer.tsx      pie
│   ├── barra-movil.tsx      barra fija de acciones en móvil
│   └── escudo.tsx           sello del despacho (marca)
├── data/
│   ├── notaria.ts           ⭐ todo el contenido editable del sitio
│   └── resenas.ts           testimonios (ver aviso más abajo)
├── lib/
│   ├── agenda.ts            horarios disponibles y validación con zod
│   └── utils.ts             helper `cn`
├── public/                  ilustración de la fachada
└── scripts/optimize-image.mjs
```

## Qué editar

Casi todo el contenido vive en **`data/notaria.ts`**: teléfono, correo,
dirección, horario, servicios con sus requisitos, pasos del proceso y preguntas
frecuentes. Cambiar un dato ahí lo actualiza en todas las secciones, en los
metadatos de buscadores y en el JSON-LD.

Los horarios que ofrece el formulario se definen en **`lib/agenda.ts`**
(`BLOQUES_ENTRE_SEMANA` y `BLOQUES_SABADO`).

## Antes de publicar

### 1. Verificar el horario de atención

El horario en `data/notaria.ts` es el habitual de un despacho notarial,
ajustado al cierre a las 19:00 h que reporta Google. **Confírmalo con la
notaría** y corrige `horario` y `horarioISO`.

### 2. Sustituir los testimonios

Los textos de `data/resenas.ts` son **borradores de ejemplo, no reseñas
reales**. Reemplázalos por testimonios de clientes con su autorización y marca
`verificada: true`. Mientras haya alguno sin verificar, el sitio no publica
estrellas ni calificación promedio, y muestra un aviso visible recordando el
pendiente — publicar valoraciones inventadas incumple las políticas de Google y
puede penalizar el posicionamiento.

### 3. Poner la fotografía de la fachada

El repositorio incluye `public/fachada-notaria-97.svg`, una ilustración de la
fachada en la paleta del sitio, para que todo funcione sin depender de la foto.
Para usar la fotografía real:

```sh
npm run optimize:image -- ~/ruta/a/la-foto-de-la-fachada.jpg
```

Genera AVIF, WebP y JPEG a 1600 px, una variante móvil de 800 px y una
miniatura difuminada. Aplica además un ajuste de color (ligera desaturación,
más calidez y sombras levantadas) que acerca el rojo intenso de la fachada al
vino de la paleta, para que la foto no rompa la armonía de la interfaz.

Después, en `components/sections/fachada.tsx`, cambia:

```ts
const FUENTE_IMAGEN = "/fachada-notaria-97.svg"   // →  "/fachada-notaria-97.jpg"
```

### 4. Conectar la recepción de citas

Sin configuración el formulario funciona: valida, confirma al visitante y deja
la solicitud en el log del servidor. Para que llegue al despacho, copia
`.env.example` a `.env.local` y define **una** de las dos opciones:

```sh
# A) Correo con Resend
RESEND_API_KEY=re_...
NOTARIA_EMAIL_DESTINO=notaria97trc@outlook.com
NOTARIA_EMAIL_REMITENTE=citas@notariapublica97.com.mx

# B) Automatización (Zapier, Make, n8n, Google Sheets…)
AGENDA_WEBHOOK_URL=https://...
```

> El control de abuso de `app/api/agendar/route.ts` guarda los intentos en
> memoria: sirve para una sola instancia. Si despliegas con escalado
> horizontal, sustitúyelo por un contador compartido (Upstash, Redis).

## Diseño

Paleta sobria de cuatro tonos, definida como variables OKLCH en
`app/globals.css`:

| Token | Uso |
| --- | --- |
| `--brand-wine` | Color institucional, tomado de la fachada |
| `--brand-brass` | Latón: filetes, viñetas y acentos, nunca superficies grandes |
| `--brand-ivory` | Fondos cálidos |
| `--brand-graphite` | Texto |

Tipografía: **Cormorant Garamond** para títulos (el aire notarial) e **Inter**
para el texto corrido. El modo oscuro está definido en `.dark`; para activarlo
basta añadir esa clase al `<html>`.

### Móvil

La página está pensada para leerse cómodamente en el teléfono:

- Los seis servicios se presentan como acordeón (en escritorio, rejilla de
  tarjetas), lo que reduce esa sección de 3.5 pantallas a 1.1.
- Se muestran tres testimonios; el resto aparece a partir de `sm`.
- Barra fija inferior con *Llamar* y *Agendar visita*, que se oculta sobre el
  formulario y el pie para no duplicar acciones.
- Ritmo vertical más corto y objetivos táctiles de al menos 44 px.

## Accesibilidad

- Enlace para saltar al contenido, marcado semántico y `aria-*` en los
  controles del formulario.
- Errores de validación asociados a cada campo con `aria-describedby` y
  `role="alert"`.
- Se respeta `prefers-reduced-motion`: las animaciones se desactivan.
- Sin desbordamiento horizontal a 390 px ni a 1440 px.

## Fuentes de los datos

Dirección, teléfono, colonia y código postal proceden del perfil de Google Maps
del despacho. El nombre del titular, el distrito notarial y el catálogo de
trámites se contrastaron con directorios notariales públicos:

- [Directorio de notarios de Coahuila](https://www.notariascoahuila.gob.mx/new/DIRECTORIO%20DE%20NOTARIOS.pdf)
- [Colegio Nacional del Notariado Mexicano](https://www.notariadomexicano.org.mx/directorio-de-notarios/coahuila/)
- [Fedatarios Públicos — Notaría 97 Saltillo](https://fedatariospublicos.org.mx/notarios/coahuila/lic-jorge-luis-nunez-aguirre-97-saltillo)
- Perfiles del despacho en [Facebook](https://www.facebook.com/NotariaPublica97/) y [X](https://x.com/notaria97)

## Despliegue

Funciona en cualquier plataforma con soporte para Next.js.

### Vercel conectado al repositorio (recomendado)

El sitio vive en el subdirectorio `web/` de este repositorio, así que el
proyecto de Vercel necesita saberlo:

1. En el panel de Vercel, abre el proyecto y ve a **Settings → Git**.
2. Conecta el repositorio `mexow182/Graphify`.
3. En **Settings → Build and Deployment**, fija el **Root Directory** en `web`.
   Sin esto el build falla: Vercel busca el `package.json` en la raíz, donde
   sólo está el CLI de Python.
4. En **Settings → Environment Variables**, declara las variables del paso 4 de
   la sección anterior para que las solicitudes de cita lleguen al despacho.

Con el repositorio conectado, cada push despliega solo: la rama de producción
va al dominio principal y cualquier otra rama genera una vista previa.

### Despliegue manual

```sh
cd web
vercel
```

El primer despliegue pregunta por la configuración; responde `web` cuando pida
el directorio raíz si lo ejecutas desde la raíz del repositorio.
