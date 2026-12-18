import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import { useIsDesktop } from '../../hooks/useMediaQuery'
import { photosFor } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Polaroid } from '../base/Polaroid'
import { ChapterHeader, Screens } from '../base/Reveal'
import { PolaroidDeck } from './PolaroidDeck'
import c from './chapters.module.css'

const t = historia.pena
const scatter = [-5, 3, -2, 6, -4, 2.5, -6, 4, -3, 5]

export function TuPena() {
  const fotos = photosFor('pena')
  const desktop = useIsDesktop()
  const half = Math.ceil(t.pantallas.length / 2)

  return (
    <Chapter id="pena">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      <Screens items={t.pantallas.slice(0, half)} short />

      {desktop ? (
        <div className={c.scatter}>
          {fotos.map((f, i) => (
            <motion.div
              key={f?.id ?? i}
              className={c.scatterItem}
              style={{ marginTop: i % 2 ? '3.5rem' : 0 }}
              initial={{ opacity: 0, y: 50, rotate: scatter[i % scatter.length] * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: scatter[i % scatter.length] }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.1, delay: (i % 4) * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Polaroid photo={f} index={i} sizes="(min-width: 1600px) 320px, 22vw" />
            </motion.div>
          ))}
        </div>
      ) : (
        <PolaroidDeck photos={fotos} hint={t.pista} />
      )}

      <Screens items={t.pantallas.slice(half)} short />
    </Chapter>
  )
}
