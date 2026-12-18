import manifest from '../content/photos.json'
import { historia } from '../content/historia.es'

export interface PhotoEntry {
  id: string
  /** ruta base, ej: "photos/abc123" → {base}/photos/abc123-800.webp */
  src: string
  width: number
  height: number
  widths: number[]
  orientation: 'portrait' | 'landscape' | 'square'
  /** data URL diminuta para el desenfoque mientras carga */
  blur?: string
  alt: string
  caption?: string
  section: string
  focalPoint?: string
  date?: string
  og?: boolean
}

const all = manifest as PhotoEntry[]

/** Capítulos que tienen huecos de foto y cuántos. */
export const slotCounts: Record<string, number> = {
  apareces: historia.apareces.fotos,
  noche: historia.noche.fotos,
  pena: historia.pena.fotos,
  luz: historia.luz.fotos,
  orgullo: historia.orgullo.fotos,
  prueba: historia.prueba.fotos,
}

/** Devuelve exactamente `count` elementos: fotos de esa sección o null (placeholder). */
export function photosFor(section: keyof typeof slotCounts): (PhotoEntry | null)[] {
  const count = slotCounts[section] ?? 0
  const list = all.filter((p) => p.section === section).slice(0, count)
  return Array.from({ length: count }, (_, i) => list[i] ?? null)
}

/** Galería: fotos marcadas "galeria", sin sección conocida, o que sobraron de un capítulo. "oculta" no se muestra. */
export function galleryPhotos(): PhotoEntry[] {
  const used = new Map<string, number>()
  const result: PhotoEntry[] = []
  for (const p of all) {
    if (p.section === 'oculta') continue
    const max = slotCounts[p.section]
    if (max === undefined) {
      result.push(p)
      continue
    }
    const n = used.get(p.section) ?? 0
    if (n >= max) result.push(p)
    used.set(p.section, n + 1)
  }
  return result
}

export function srcSet(p: PhotoEntry, format: 'avif' | 'webp') {
  return p.widths.map((w) => `${import.meta.env.BASE_URL}${p.src}-${w}.${format} ${w}w`).join(', ')
}

export function fallbackSrc(p: PhotoEntry) {
  const w = p.widths.includes(800) ? 800 : p.widths[p.widths.length - 1]
  return `${import.meta.env.BASE_URL}${p.src}-${w}.webp`
}
