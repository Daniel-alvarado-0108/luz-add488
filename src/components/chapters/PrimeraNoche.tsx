import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import { photosFor } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Polaroid } from '../base/Polaroid'
import { ChapterHeader, Screen } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.noche
const tilts = [-4, 3.5, -2.5, 4]

export function PrimeraNoche() {
  const fotos = photosFor('noche')
  // Reparte las fotos entre las pantallas: una foto después de cada N pantallas.
  const every = Math.max(1, Math.ceil(t.pantallas.length / Math.max(1, fotos.length)))
  let fi = 0

  return (
    <Chapter id="noche">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      {t.pantallas.map((lines, i) => {
        const showPhoto = fi < fotos.length && (i % every === 0 || i === t.pantallas.length - 1)
        const idx = showPhoto ? fi++ : -1
        return (
          <div key={i} className={c.pairRow} data-flip={idx % 2 === 1}>
            <Screen lines={lines} short />
            {idx >= 0 && (
              <motion.div
                className={c.pairPhoto}
                initial={{ opacity: 0, y: 40, rotate: tilts[idx % tilts.length] * 1.8 }}
                whileInView={{ opacity: 1, y: 0, rotate: tilts[idx % tilts.length] }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Polaroid photo={fotos[idx]} index={idx + 1} sizes="(min-width: 1024px) 380px, 72vw" />
              </motion.div>
            )}
          </div>
        )
      })}
    </Chapter>
  )
}
