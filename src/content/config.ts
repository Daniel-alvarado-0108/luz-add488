// Ajustes generales. Edita aquí sin tocar componentes.
export const config = {
  /** Su nombre, tal como debe verse en pantalla. */
  herName: 'Mariannys',

  /** Día en que nos conocimos (hora de Venezuela, UTC-4). Lo usa el contador. */
  startDate: '2026-07-25T00:00:00-04:00',

  /**
   * URL pública del sitio (GitHub Pages), SIN barra final.
   * WhatsApp la necesita para mostrar la vista previa.
   */
  siteUrl: 'https://daniel-alvarado-0108.github.io/luz-add488',

  /** Texto que se ve al compartir el enlace (WhatsApp) y en la pestaña. */
  meta: {
    title: 'Para ti, Mariannys',
    description: 'Una carta que se lee despacio. Ábrela cuando estés tranquila.',
  },
} as const
