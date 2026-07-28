# Taco Carpa — sitio web

Landing de una página para **Taco Carpa**, taquería en Blvd. Mirasierra 334,
Saltillo, Coahuila.

HTML, CSS y JS planos. Sin build, sin dependencias, sin peticiones a terceros
salvo el mapa embebido.

## Cómo verlo

```bash
cd site
python3 -m http.server 8000
# abre http://localhost:8000
```

Para publicarlo basta subir la carpeta `site/` a cualquier hosting estático
(GitHub Pages, Netlify, Vercel, un bucket).

## Estructura

| Archivo      | Qué hace                                                     |
|--------------|--------------------------------------------------------------|
| `index.html` | Contenido y estructura, con datos estructurados schema.org    |
| `styles.css` | Estilos, tokens de diseño y breakpoints                       |
| `fonts.css`  | `@font-face` de las fuentes auto-alojadas                     |
| `app.js`     | Estado abierto/cerrado, tabla de horarios, nav móvil, reveals |
| `fonts/`     | Anton e Inter (subconjuntos latin y latin-ext, ~184 KB)       |

## Detalles de implementación

**Estado "Abierto ahora"** — `app.js` calcula si la taquería está abierta
usando la hora de `America/Monterrey`, no el reloj del visitante, para que
alguien que consulte desde otro huso vea el dato correcto. Se recalcula cada
minuto y al volver a la pestaña. Si `Intl` falla, cae a la hora local.

**Horario** — vive en la constante `SCHEDULE` de `app.js`, en minutos desde
medianoche e indexada por día (0 = domingo). Cambiar un horario es editar esa
tabla; la lista de la sección Horarios y el estado del hero se derivan de ahí.
El horario también está duplicado en el bloque JSON-LD de `index.html` para los
buscadores: si cambias uno, cambia el otro.

**Fuentes** — Anton (títulos) e Inter (texto) están auto-alojadas en `fonts/`
en lugar de cargarse desde Google Fonts, para no depender de un tercero ni
pagar DNS + TLS antes de la primera pintura. Inter es variable: un solo archivo
por subconjunto cubre los pesos 400–700.

**Mapa** — se embebe con la URL pública de Google Maps (`output=embed`), sin
API key. Debajo del iframe hay un respaldo con la dirección y un enlace, que
queda visible si el iframe no carga (sin conexión, bloqueador de terceros).

**Accesibilidad** — HTML semántico, skip link, foco visible, el menú móvil
gestiona `aria-expanded` y cierra con `Escape`, y todo el movimiento se apaga
con `prefers-reduced-motion`.

## Datos del negocio

Tomados de fuentes públicas (Google Maps, Restaurant Guru, Rappi, DiDi Food,
directorios locales) en julio de 2026:

- Dirección: Blvd. Mirasierra 334, Col. Mirasierra, Saltillo, Coahuila
- Teléfono: 844 413 3232
- Operando desde diciembre de 2014
- Calificación pública ~4.1/5 con más de 1,000 reseñas
- Especialidades: tacos al pastor y de bistec, gringas, quesadillas, burritos,
  papas asadas, tortas

**Pendiente de confirmar con el negocio:**

- **Horarios.** Los agregadores reportan L–V 12:00–22:00 y S–D 13:00–23:00,
  pero no coinciden entre sí. Verificar y actualizar `SCHEDULE` en `app.js`.
- **Teléfono.** También aparece publicado como 844 413 4242.
- **Precios.** El menú se muestra sin precios a propósito: no se encontró una
  lista pública confiable y no tiene sentido inventarlos.
- **Fotos.** El sitio usa una ilustración SVG; conviene sustituirla por fotos
  reales del trompo y del local.
- **Redes.** Está enlazado el Facebook oficial. Falta confirmar si hay
  Instagram activo.
