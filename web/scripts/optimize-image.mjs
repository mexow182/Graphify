#!/usr/bin/env node
/**
 * Optimiza la fotografía de la fachada para el sitio.
 *
 *   npm run optimize:image -- ruta/a/la-foto.jpg
 *
 * Genera en `public/`:
 *   fachada-notaria-97.avif        1600 px  — formato principal
 *   fachada-notaria-97.webp        1600 px  — respaldo
 *   fachada-notaria-97.jpg         1600 px  — respaldo universal / Open Graph
 *   fachada-notaria-97-800.webp     800 px  — móvil
 *   fachada-notaria-97-blur.txt              — data URI para `blurDataURL`
 *
 * El ajuste de color (ligera desaturación, calidez y elevación de sombras)
 * acerca el rojo saturado de la fachada al vino de la paleta, para que la
 * fotografía no rompa la armonía de la interfaz.
 */

import { existsSync } from "node:fs"
import { writeFile } from "node:fs/promises"
import path from "node:path"
import sharp from "sharp"

const entrada = process.argv[2]

if (!entrada) {
  console.error(`
Falta la ruta de la imagen.

  npm run optimize:image -- ~/Descargas/fachada.jpg
`)
  process.exit(1)
}

if (!existsSync(entrada)) {
  console.error(`No se encontró el archivo: ${entrada}`)
  process.exit(1)
}

const salida = path.join(process.cwd(), "public")
const base = "fachada-notaria-97"
const ANCHO = 1600
const ANCHO_MOVIL = 800

/** Ajuste cromático compartido por todas las variantes. */
const graduar = (img) =>
  img
    .modulate({ saturation: 0.88, brightness: 1.04 })
    .linear(1.03, -4)
    .gamma(1.04)

const origen = sharp(entrada).rotate()
const meta = await origen.metadata()

const redimensionar = (ancho) =>
  graduar(
    sharp(entrada)
      .rotate()
      .resize({ width: ancho, withoutEnlargement: true }),
  )

await redimensionar(ANCHO).avif({ quality: 62, effort: 6 }).toFile(path.join(salida, `${base}.avif`))
await redimensionar(ANCHO).webp({ quality: 80 }).toFile(path.join(salida, `${base}.webp`))
await redimensionar(ANCHO).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(salida, `${base}.jpg`))
await redimensionar(ANCHO_MOVIL).webp({ quality: 78 }).toFile(path.join(salida, `${base}-${ANCHO_MOVIL}.webp`))

// Miniatura difuminada en base64 para el placeholder de next/image
const blur = await redimensionar(24).blur(1.2).webp({ quality: 40 }).toBuffer()
const dataUri = `data:image/webp;base64,${blur.toString("base64")}`
await writeFile(path.join(salida, `${base}-blur.txt`), dataUri, "utf8")

console.log(`
Imagen optimizada — original ${meta.width}×${meta.height} (${meta.format})

  public/${base}.avif
  public/${base}.webp
  public/${base}.jpg
  public/${base}-${ANCHO_MOVIL}.webp
  public/${base}-blur.txt

Siguiente paso: en components/sections/fachada.tsx cambia FUENTE_IMAGEN
de "/${base}.svg" a "/${base}.jpg".
`)
