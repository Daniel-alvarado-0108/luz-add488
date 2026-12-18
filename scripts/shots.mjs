// Capturas de verificación en celular, tablet, laptop y PC.
//
//   npm run build && npx vite preview --port 4173   (en otra terminal)
//   npm run shots                     → toda la matriz
//   npm run shots -- --only=iphone13  → solo una pantalla
//   npm run shots -- --reduced        → con movimiento reducido
//   npm run shots -- --url=http://localhost:5173
//
// Guarda en shots/<pantalla>/ y avisa si hay scroll horizontal o errores de consola.
import { chromium } from 'playwright'
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=')
    return [k, v ?? true]
  }),
)
const URL = args.url ?? 'http://localhost:4173'
const reduced = Boolean(args.reduced)

const matrix = [
  { name: 'android-360', width: 360, height: 740, mobile: true },
  { name: 'iphone-se', width: 375, height: 667, mobile: true },
  { name: 'iphone13', width: 390, height: 844, mobile: true },
  { name: 'promax', width: 430, height: 932, mobile: true },
  { name: 'phone-landscape', width: 844, height: 390, mobile: true },
  { name: 'ipad', width: 768, height: 1024, mobile: true },
  { name: 'ipad-landscape', width: 1024, height: 768, mobile: true },
  { name: 'ipadpro', width: 1024, height: 1366, mobile: true },
  { name: 'ipadpro-landscape', width: 1366, height: 1024, mobile: true },
  { name: 'laptop-1366', width: 1366, height: 768 },
  { name: 'laptop-1440', width: 1440, height: 900 },
  { name: 'pc-1920', width: 1920, height: 1080 },
  { name: 'pc-2560', width: 2560, height: 1440 },
].filter((v) => !args.only || String(args.only).split(',').includes(v.name))

const chapters = ['bajo', 'dios', 'altibajos', 'errores', 'apareces', 'noche', 'pena', 'luz', 'orgullo', 'prueba', 'promesas', 'contador', 'galeria', 'gracias']

const outRoot = path.resolve(args.out ?? 'shots', reduced ? 'reduced' : 'normal')
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const problems = []

const browser = await chromium.launch()

for (const vp of matrix) {
  const dir = path.join(outRoot, vp.name)
  await rm(dir, { recursive: true, force: true })
  await mkdir(dir, { recursive: true })

  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    deviceScaleFactor: 1,
    isMobile: Boolean(vp.mobile),
    hasTouch: Boolean(vp.mobile),
    reducedMotion: reduced ? 'reduce' : 'no-preference',
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto(URL, { waitUntil: 'networkidle' })
  await sleep(3800)
  await page.screenshot({ path: path.join(dir, '00-portada.png') })
  await page.getByRole('button', { name: /toca para comenzar/i }).click()
  await sleep(1800)

  const overflow = []
  for (const [i, id] of chapters.entries()) {
    const top = await page.evaluate((id) => {
      const el = document.getElementById(id)
      return el ? el.getBoundingClientRect().top + window.scrollY : null
    }, id)
    if (top === null) continue
    const height = await page.evaluate((id) => document.getElementById(id).offsetHeight, id)
    // recorre el capítulo pantalla a pantalla para disparar los revelados
    const step = Math.round(vp.height * 0.75)
    let shot = 0
    for (let y = top; y < top + height; y += step) {
      await page.evaluate((y) => window.scrollTo(0, y), y)
      await sleep(reduced ? 350 : 1300)
      if (shot < 6) {
        await page.screenshot({ path: path.join(dir, `${String(i + 1).padStart(2, '0')}-${id}-${shot}.png`) })
      }
      shot++
      const sw = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      if (sw > 0) overflow.push(`${id} (+${sw}px)`)
    }
  }

  if (overflow.length) problems.push(`${vp.name}: scroll horizontal en ${[...new Set(overflow)].join(', ')}`)
  if (errors.length) problems.push(`${vp.name}: errores de consola → ${[...new Set(errors)].slice(0, 5).join(' | ')}`)
  console.log(`✓ ${vp.name} (${vp.width}×${vp.height})`)
  await context.close()
}

await browser.close()
console.log(problems.length ? `\nProblemas:\n- ${problems.join('\n- ')}` : '\nSin scroll horizontal ni errores de consola.')
