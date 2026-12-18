// Arco de color = arco emocional. Azul noche → dorado → rosa atardecer → crema → noche cálida.
export type ChapterId =
  | 'bajo'
  | 'dios'
  | 'altibajos'
  | 'errores'
  | 'apareces'
  | 'noche'
  | 'pena'
  | 'luz'
  | 'orgullo'
  | 'prueba'
  | 'promesas'
  | 'contador'
  | 'galeria'
  | 'gracias'

export interface Palette {
  /** fondo */
  bg: string
  /** degradado suave encima del fondo (para que no sea plano) */
  glow: string
  /** texto */
  fg: string
  /** texto secundario */
  muted: string
  /** acento */
  accent: string
  /** color de las luciérnagas [r, g, b] */
  firefly: [number, number, number]
}

export const palettes: Record<ChapterId | 'gate', Palette> = {
  gate: { bg: '#05070e', glow: 'rgba(60, 80, 140, 0.10)', fg: '#e9e5dd', muted: '#8b90a3', accent: '#e9c27a', firefly: [170, 190, 255] },
  bajo: { bg: '#060811', glow: 'rgba(50, 70, 130, 0.12)', fg: '#c9ccd8', muted: '#7d8296', accent: '#f0c98a', firefly: [150, 170, 235] },
  dios: { bg: '#0d1530', glow: 'rgba(233, 194, 122, 0.16)', fg: '#efe7d6', muted: '#a8a8b8', accent: '#e9c27a', firefly: [240, 210, 150] },
  altibajos: { bg: '#161c3a', glow: 'rgba(170, 140, 200, 0.14)', fg: '#ece6dc', muted: '#a9a7bd', accent: '#f0b97a', firefly: [235, 200, 160] },
  errores: { bg: '#1b1a29', glow: 'rgba(140, 130, 170, 0.12)', fg: '#e4dfd8', muted: '#9d98a8', accent: '#d9b48a', firefly: [220, 195, 170] },
  apareces: { bg: '#3e2240', glow: 'rgba(244, 166, 160, 0.22)', fg: '#fbefe8', muted: '#dcbcc4', accent: '#f6b3a8', firefly: [255, 190, 170] },
  noche: { bg: '#5e2b42', glow: 'rgba(255, 190, 150, 0.22)', fg: '#fff2ea', muted: '#e6c4c6', accent: '#ffc79a', firefly: [255, 200, 160] },
  pena: { bg: '#a45a55', glow: 'rgba(255, 214, 170, 0.28)', fg: '#fff7f0', muted: '#f6dccf', accent: '#ffe0b0', firefly: [255, 220, 170] },
  luz: { bg: '#efbf7c', glow: 'rgba(255, 246, 214, 0.55)', fg: '#3b2318', muted: '#6e4a35', accent: '#9e3f2f', firefly: [255, 250, 220] },
  orgullo: { bg: '#f4d8bd', glow: 'rgba(255, 240, 225, 0.6)', fg: '#3a2219', muted: '#7a5646', accent: '#a5483a', firefly: [255, 236, 200] },
  prueba: { bg: '#fbecd8', glow: 'rgba(255, 220, 170, 0.5)', fg: '#3a2219', muted: '#7c5a48', accent: '#b0573f', firefly: [255, 215, 160] },
  promesas: { bg: '#f6e0cf', glow: 'rgba(244, 170, 160, 0.28)', fg: '#3a2219', muted: '#7d5848', accent: '#b44c48', firefly: [255, 200, 180] },
  contador: { bg: '#f1cfc0', glow: 'rgba(255, 236, 220, 0.5)', fg: '#3a2219', muted: '#7d5848', accent: '#a84444', firefly: [255, 210, 190] },
  galeria: { bg: '#fbf2e8', glow: 'rgba(255, 220, 190, 0.45)', fg: '#3a2219', muted: '#7d5d4d', accent: '#b0573f', firefly: [255, 215, 175] },
  gracias: { bg: '#2a1823', glow: 'rgba(255, 190, 150, 0.20)', fg: '#fbeee6', muted: '#d2b7b9', accent: '#ffc98f', firefly: [255, 205, 160] },
}

export const chapterOrder: ChapterId[] = [
  'bajo',
  'dios',
  'altibajos',
  'errores',
  'apareces',
  'noche',
  'pena',
  'luz',
  'orgullo',
  'prueba',
  'promesas',
  'contador',
  'galeria',
  'gracias',
]
