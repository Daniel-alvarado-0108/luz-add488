// ─────────────────────────────────────────────────────────────────────────────
//  TODO EL TEXTO DE LA PÁGINA VIVE AQUÍ.
//  Puedes cambiar cualquier frase sin tocar los componentes.
//
//  · Cada "pantalla" es una lista de 1 o 2 frases que aparecen juntas.
//  · "fotos" = cuántos huecos de foto tiene ese capítulo. Si tienes menos fotos
//    asignadas a esa sección, se ven placeholders; si tienes más, las que sobran
//    pasan a la galería final.
//  · Para cursiva usa *así* dentro de una frase.
// ─────────────────────────────────────────────────────────────────────────────

import { config } from './config'

export type Pantalla = string[]

export interface Hito {
  texto: string
  /** -1 (lo más bajo) a 1 (lo más alto): dibuja la línea que sube y baja */
  nivel: number
}

export interface Promesa {
  frente: string
  reverso: string
}

export const historia = {
  portada: {
    frase: 'Hay cosas que no caben en un mensaje.',
    nombre: config.herName,
    boton: 'Toca para comenzar',
    pista: 'Tómate tu tiempo. Desliza despacio.',
  },

  bajo: {
    kicker: '2025',
    titulo: 'El punto más bajo',
    pantallas: [
      ['2025 fue el año más oscuro que me ha tocado vivir.'],
      ['Afuera había ruido,', 'pero por dentro solo había silencio.'],
      ['Estaba rodeado de gente', 'y aun así me sentía solo.'],
      ['No sabía para dónde ir.', 'Ni siquiera sabía si quería ir a algún lado.'],
    ] as Pantalla[],
  },

  dios: {
    kicker: 'Y entonces',
    titulo: 'Dios me escuchó',
    pantallas: [
      ['Cuando uno toca fondo,', 'lo único que queda es mirar hacia arriba.'],
      ['Y lo busqué.', 'Con lo poquito que me quedaba, lo busqué.'],
      ['Y Él respondió.', 'No de golpe: como amanece, poquito a poco.'],
      ['Esa fue la *primera luz*.'],
    ] as Pantalla[],
  },

  altibajos: {
    kicker: '2026',
    titulo: 'Sueños, altos y bajos',
    intro: [['Llegó 2026 con sueños nuevos', 'y muchas ganas de hacer las cosas bien.']] as Pantalla[],
    hitos: [
      { texto: 'Empecé a trabajar. Sentí que por fin arrancaba.', nivel: 0.7 },
      { texto: 'Vinieron los rechazos, uno detrás de otro.', nivel: -0.55 },
      { texto: 'Le reclamé a Dios. Le pregunté por qué.', nivel: -0.9 },
      { texto: 'Cuando las cosas salían, celebraba de más.', nivel: 0.85 },
      { texto: 'Y sin darme cuenta, me fui alejando de Él.', nivel: -0.4 },
      { texto: 'Llené los vacíos con fiestas que no llenaban nada.', nivel: -0.8 },
      { texto: 'El gimnasio se volvió mi refugio: ahí sí respiraba.', nivel: 0.35 },
    ] as Hito[],
    cierre: [['Subía y bajaba.', 'Así se me fue ese año.']] as Pantalla[],
  },

  errores: {
    kicker: 'Con humildad',
    titulo: 'Reconocer mis errores',
    pantallas: [
      ['También tengo que decirlo:', 'herí a personas que no se lo merecían.'],
      ['Me cerré al amor.', 'Me convencí de que era mejor así.'],
      ['No te lo cuento para que pese.', 'Te lo cuento para que veas cuánto cambió todo después.'],
    ] as Pantalla[],
  },

  apareces: {
    kicker: 'Julio',
    titulo: 'Y apareces tú',
    antes: [
      ['Una reunión de amigos.', 'Una noche que parecía cualquiera.'],
      ['Alfredo me presenta a alguien', 'y me dice bajito:'],
    ] as Pantalla[],
    destacado: '«Esta es la tuya.»',
    despues: [['Y desde ese momento,', 'todo empezó a tener *color*.']] as Pantalla[],
    fotos: 1,
  },

  noche: {
    kicker: 'Esa primera noche',
    titulo: 'Un carro, tú y yo',
    pantallas: [
      ['Esa noche agarré el carro a escondidas.', '(Que no se entere nadie.)'],
      ['Te cargué en mis brazos', 'y te llevé hasta tu casa.'],
      ['Antes de irme te invité a Karma,', 'así, sin pensarlo mucho.'],
      ['Y me fui pensando:', '*«concha, no hay vida».*'],
    ] as Pantalla[],
    fotos: 2,
  },

  pena: {
    kicker: 'Tu pena, mi sonrisa',
    titulo: 'Poquito a poco',
    pantallas: [
      ['Te escribía y me respondías cortico.', 'Y yo, igual, feliz.'],
      ['Desaparecías horas del chat', 'y yo pendiente del teléfono como un loco.'],
      ['Hasta que te volví a ver.', 'Y otra vez. Y otra vez.'],
      ['Y llegó el cerro.', 'Ese día lo guardo aquí, conmigo.'],
    ] as Pantalla[],
    pista: 'Desliza las fotos',
    fotos: 8,
  },

  luz: {
    kicker: 'Entonces lo entendí',
    titulo: 'Tú eras la luz',
    pantallas: [
      ['Mis reuniones empezaron a salir mejor.', 'Mis días también.'],
      ['Hasta en el trabajo me iba distinto,', 'y yo sabía por qué.'],
      ['Cuando el mundo se me pone pesado,', 'un «te amo» tuyo me calma.'],
      ['Tú eras la luz', 'que yo estaba esperando.'],
    ] as Pantalla[],
    fotos: 1,
  },

  orgullo: {
    kicker: 'Quiero que lo sepas',
    titulo: 'Estoy orgulloso de ti',
    frases: [
      'De lo luchadora que eres.',
      'De cómo extrañas a tu familia y aun así sigues adelante.',
      'De que te levantas cada día, aunque cueste.',
      'De cómo vas soltando lo que no te hace bien.',
      'De tu sensibilidad, que es de lo más bonito que tienes.',
    ],
    fotos: 3,
  },

  prueba: {
    frase: 'Para mí, la prueba de que Dios existe es que te puso en mi camino justo cuando más te necesitaba.',
    fotos: 1,
  },

  promesas: {
    kicker: 'Lo que te prometo',
    titulo: 'Mis promesas',
    pista: 'Toca cada tarjeta',
    tarjetas: [
      { frente: 'Amor sincero', reverso: 'Te voy a querer de verdad, sin máscaras y sin juegos.' },
      { frente: 'Lealtad', reverso: 'Puedes estar tranquila: soy tuyo, en todas.' },
      { frente: 'Respeto', reverso: 'Tu voz, tus tiempos y tus sueños siempre van a importar.' },
      { frente: 'Apoyo', reverso: 'Lo bueno lo celebro contigo. En lo difícil, aquí estoy.' },
      { frente: 'Siempre tú', reverso: 'Un negrito que siempre va a elegirte.' },
    ] as Promesa[],
  },

  contador: {
    kicker: 'Desde el 25 de julio de 2026',
    titulo: 'El tiempo que llevo agradeciendo que llegaste',
    unidades: {
      meses: ['mes', 'meses'],
      dias: ['día', 'días'],
      horas: ['hora', 'horas'],
      minutos: ['minuto', 'minutos'],
      segundos: ['segundo', 'segundos'],
    },
  },

  galeria: {
    kicker: 'Nosotros',
    titulo: 'Nuestros momentos',
    pista: 'Toca una foto para verla grande',
  },

  gracias: {
    pantallas: [
      ['Gracias por llegar', 'cuando yo ya no esperaba nada.'],
      ['Gracias por salvarme, amor.'],
      ['Te amo muchísimo,', '*mi gochita.*'],
    ] as Pantalla[],
    boton: 'Toca aquí',
    mensajeFinal: 'Gracias por aparecer en mi vida.',
    firma: 'Tu negrito, Daniel',
  },

  ui: {
    volverInicio: 'Volver al inicio',
    fotoAqui: 'tu foto aquí',
    fotoNoCarga: 'esta foto no cargó',
    cerrar: 'Cerrar',
    anterior: 'Foto anterior',
    siguiente: 'Foto siguiente',
    mantenPresionado: 'Mantén presionado en cualquier parte ♥',
  },
}
