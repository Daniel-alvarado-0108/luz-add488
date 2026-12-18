// npm run photos
//
// Lee fotos-originales/, corrige la orientación (EXIF de iPhone), quita metadatos (GPS),
// genera AVIF + WebP en 480/800/1200/1920 px, una miniatura borrosa, y actualiza
// src/content/photos.json SIN borrar lo que tú editaste (alt, caption, section, focalPoint, og).
import exifr from 'exifr'
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = path.resolve('fotos-originales')
const OUT = path.resolve('public/photos')
const MANIFEST = path.resolve('src/content/photos.json')
const HISTORIA = path.resolve('src/content/historia.es.ts')
const WIDTHS = [480, 800, 1200, 1920]
const EXT = /\.(jpe?g|png|webp|heic|heif|tiff?|avif)$/i
const EDITABLE = ['alt', 'caption', 'section', 'focalPoint', 'og', 'date']

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'foto'

await mkdir(OUT, { recursive: true })
await mkdir(SRC, { recursive: true })

const previous = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, 'utf8')) : []
const prevById = new Map(previous.map((p) => [p.id, p]))
const files = (await readdir(SRC)).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, 'es', { numeric: true }))

const result = []
const failed = []

for (const file of files) {
  const full = path.join(SRC, file)
  const buf = await readFile(full)
  const hash = createHash('sha1').update(buf).digest('hex').slice(0, 8)
  const id = `${slug(path.parse(file).name)}-${hash.slice(0, 4)}`
  const prev = prevById.get(id)
  // conserva lo que editaste a mano (también si la foto se reemplazó con el mismo nombre)
  const edited = prev ?? previous.find((p) => p.file === file)
  // "oculta": no se genera ni se publica ningún archivo de esa foto
  const hidden = edited?.section === 'oculta'

  try {
    const meta = await sharp(buf, { failOn: 'none' }).metadata()
    const swap = (meta.orientation ?? 1) >= 5
    const width = swap ? meta.height : meta.width
    const height = swap ? meta.width : meta.height
    const widths = WIDTHS.filter((w) => w < width)
    if (width < WIDTHS[WIDTHS.length - 1]) widths.push(width)

    const upToDate = hidden || (prev && prev.hash === hash && widths.every((w) => existsSync(path.join(OUT, `${id}-${w}.avif`)) && existsSync(path.join(OUT, `${id}-${w}.webp`))))

    let blur = hidden ? undefined : prev?.blur
    if (!upToDate) {
      for (const w of widths) {
        const base = sharp(buf, { failOn: 'none' }).rotate().resize({ width: w, withoutEnlargement: true })
        await base.clone().avif({ quality: 52, effort: 4 }).toFile(path.join(OUT, `${id}-${w}.avif`))
        await base.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${id}-${w}.webp`))
      }
      const tiny = await sharp(buf, { failOn: 'none' }).rotate().resize({ width: 24 }).webp({ quality: 40 }).toBuffer()
      blur = `data:image/webp;base64,${tiny.toString('base64')}`
    }

    let date
    try {
      const exif = await exifr.parse(buf, ['DateTimeOriginal', 'CreateDate'])
      const d = exif?.DateTimeOriginal ?? exif?.CreateDate
      if (d instanceof Date && !isNaN(d)) date = d.toISOString().slice(0, 10)
    } catch {}

    const ratio = width / height
    const entry = {
      id,
      file,
      hash,
      src: `photos/${id}`,
      width,
      height,
      widths: hidden ? [] : widths,
      orientation: ratio > 1.1 ? 'landscape' : ratio < 0.9 ? 'portrait' : 'square',
      blur,
      alt: '',
      caption: '',
      section: 'galeria',
      focalPoint: '50% 50%',
      ...(date ? { date } : {}),
    }
    if (edited) for (const k of EDITABLE) if (edited[k] !== undefined) entry[k] = edited[k]

    result.push(entry)
    console.log(`${upToDate ? '·' : '✓'} ${file} → ${entry.section} (${entry.orientation}, ${widths.join('/')})`)
  } catch (e) {
    failed.push(`${file}: ${e.message}`)
  }
}

// borra versiones optimizadas de fotos que ya no existen
const keep = new Set(result.filter((r) => r.section !== 'oculta').map((r) => r.id))
for (const f of await readdir(OUT)) {
  const id = f.replace(/-\d+\.(avif|webp)$/, '')
  if (!keep.has(id)) await rm(path.join(OUT, f))
}

await writeFile(MANIFEST, JSON.stringify(result, null, 2) + '\n')

// imagen para WhatsApp: la foto marcada "og": true (o la primera)
const og = result.find((r) => r.og) ?? null
if (og) {
  const buf = await readFile(path.join(SRC, og.file))
  await sharp(buf, { failOn: 'none' }).rotate().resize(1200, 630, { fit: 'cover', position: sharp.strategy.attention }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.resolve('public/og.jpg'))
  console.log(`\nVista previa de WhatsApp: ${og.file}`)
}

// resumen por capítulo
const text = await readFile(HISTORIA, 'utf8')
const slots = {}
for (const m of text.matchAll(/\n {2}(\w+): \{([\s\S]*?)\n {2}\},/g)) {
  const f = m[2].match(/\n {4}fotos: (\d+)/)
  if (f) slots[m[1]] = Number(f[1])
}
console.log('\nFotos por capítulo:')
for (const [section, n] of Object.entries(slots)) {
  const have = result.filter((r) => r.section === section).length
  const flag = have < n ? `  ← faltan ${n - have}` : have > n ? `  (+${have - n} pasan a la galería)` : ''
  console.log(`  ${section.padEnd(10)} ${have}/${n}${flag}`)
}
console.log(`  galeria    ${result.filter((r) => !(r.section in slots) && r.section !== 'oculta').length} (+ las que sobren)`)
const ocultas = result.filter((r) => r.section === 'oculta').length
if (ocultas) console.log(`  oculta     ${ocultas} (no se muestran)`)
console.log(`\nTotal: ${result.length} fotos.`)

if (failed.length) {
  console.log('\nNo se pudieron procesar:')
  for (const f of failed) console.log('  ✗ ' + f)
  console.log('  Si son .HEIC: en el iPhone usa Ajustes › Cámara › Formatos › "Más compatible", o expórtalas como JPG.')
}
