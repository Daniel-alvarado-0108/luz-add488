// Ajustes generales. Edita aquí sin tocar componentes.
export const config = {
  /** Su nombre, tal como debe verse en pantalla. */
  herName: 'Mariannys',

  /** Día en que nos conocimos (hora de Venezuela, UTC-4). Lo usa el contador. */
  startDate: '2026-07-25T00:00:00-04:00',

  /**
   * URL pública del sitio, SIN barra final, cuando ya esté en Vercel.
   * Ej: 'https://luz-k7q2m9.vercel.app'. WhatsApp la necesita para mostrar la vista previa.
   */
  siteUrl: '',

  /** Texto que se ve al compartir el enlace (WhatsApp) y en la pestaña. */
  meta: {
    title: 'Para ti, Mariannys',
    description: 'Una carta que se lee despacio. Ábrela cuando estés tranquila.',
  },
} as const
