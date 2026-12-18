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
  gate: { bg: '#05070e', glow: 'rgba(60, 80, 140, 0.10)', fg: '#e9e5dd', muted: '#b4b8c7', accent: '#e9c27a', firefly: [170, 190, 255] },
  bajo: { bg: '#060811', glow: 'rgba(50, 70, 130, 0.12)', fg: '#dfe1ea', muted: '#a7abbd', accent: '#f0c98a', firefly: [150, 170, 235] },
  dios: { bg: '#0d1530', glow: 'rgba(233, 194, 122, 0.16)', fg: '#efe7d6', muted: '#c9c7d2', accent: '#e9c27a', firefly: [240, 210, 150] },
  altibajos: { bg: '#161c3a', glow: 'rgba(170, 140, 200, 0.14)', fg: '#ece6dc', muted: '#c8c6d6', accent: '#f0b97a', firefly: [235, 200, 160] },
  errores: { bg: '#1b1a29', glow: 'rgba(140, 130, 170, 0.12)', fg: '#e4dfd8', muted: '#c2bdcb', accent: '#d9b48a', firefly: [220, 195, 170] },
  apareces: { bg: '#3e2240', glow: 'rgba(244, 166, 160, 0.22)', fg: '#fbefe8', muted: '#ecd3d8', accent: '#f6b3a8', firefly: [255, 190, 170] },
  noche: { bg: '#5e2b42', glow: 'rgba(255, 190, 150, 0.22)', fg: '#fff2ea', muted: '#f1d9da', accent: '#ffc79a', firefly: [255, 200, 160] },
  pena: { bg: '#8e4a4a', glow: 'rgba(255, 214, 170, 0.28)', fg: '#fff7f0', muted: '#fbe7dc', accent: '#ffe0b0', firefly: [255, 220, 170] },
  luz: { bg: '#efbf7c', glow: 'rgba(255, 246, 214, 0.55)', fg: '#2a150c', muted: '#4f3122', accent: '#9e3f2f', firefly: [255, 250, 220] },
  orgullo: { bg: '#f4d8bd', glow: 'rgba(255, 240, 225, 0.6)', fg: '#26130c', muted: '#553428', accent: '#a5483a', firefly: [255, 236, 200] },
  prueba: { bg: '#fbecd8', glow: 'rgba(255, 220, 170, 0.5)', fg: '#26130c', muted: '#553428', accent: '#b0573f', firefly: [255, 215, 160] },
  promesas: { bg: '#f6e0cf', glow: 'rgba(244, 170, 160, 0.28)', fg: '#26130c', muted: '#553428', accent: '#b44c48', firefly: [255, 200, 180] },
  contador: { bg: '#f1cfc0', glow: 'rgba(255, 236, 220, 0.5)', fg: '#26130c', muted: '#553428', accent: '#a84444', firefly: [255, 210, 190] },
  galeria: { bg: '#fbf2e8', glow: 'rgba(255, 220, 190, 0.45)', fg: '#26130c', muted: '#553428', accent: '#b0573f', firefly: [255, 215, 175] },
  gracias: { bg: '#2a1823', glow: 'rgba(255, 190, 150, 0.20)', fg: '#fbeee6', muted: '#e8d3d4', accent: '#ffc98f', firefly: [255, 205, 160] },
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
