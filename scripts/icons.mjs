// Genera apple-touch-icon.png y una og.jpg provisional (hasta que marques una foto con "og": true).
import sharp from 'sharp'
import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'

const svg = await readFile('public/favicon.svg')
await sharp(svg, { density: 600 }).resize(180, 180).flatten({ background: '#0b1020' }).png().toFile('public/apple-touch-icon.png')

if (!existsSync('public/og.jpg') || process.argv.includes('--og')) {
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0d1530"/><stop offset=".55" stop-color="#5e2b42"/><stop offset="1" stop-color="#efbf7c"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="55%" r="45%">
      <stop offset="0" stop-color="#fff2d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff2d6" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path d="M600 410s-60-37-60-81c0-23 16-39 36-39 11 0 19 6 24 14 5-8 13-14 24-14 20 0 36 16 36 39 0 44-60 81-60 81z" fill="#fff4e4" opacity=".9"/>
</svg>`
  await sharp(Buffer.from(og)).jpeg({ quality: 85 }).toFile('public/og.jpg')
}
console.log('iconos listos')
