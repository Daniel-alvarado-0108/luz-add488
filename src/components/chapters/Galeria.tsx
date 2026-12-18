import { motion } from 'motion/react'
import { useState } from 'react'
import { historia } from '../../content/historia.es'
import { galleryPhotos } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Photo, PhotoPlaceholder } from '../base/Photo'
import { ChapterHeader } from '../base/Reveal'
import { Lightbox } from './Lightbox'
import c from './chapters.module.css'

const t = historia.galeria
const placeholderRatios = ['4 / 5', '3 / 4', '1 / 1', '4 / 3', '3 / 4', '4 / 5', '1 / 1', '3 / 4']

const ratioOf = (o: string) => (o === 'landscape' ? '4 / 3' : o === 'square' ? '1 / 1' : '3 / 4')

export function Galeria() {
  const fotos = galleryPhotos()
  const [open, setOpen] = useState<number | null>(null)

  return (
    <Chapter id="galeria">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      {fotos.length > 0 && <p className={c.hint}>{t.pista}</p>}
      <ul className={c.masonry}>
        {fotos.length > 0
          ? fotos.map((f, i) => (
              <motion.li
                key={f.id}
                className={c.masonryItem}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <button type="button" className={c.masonryBtn} style={{ aspectRatio: ratioOf(f.orientation) }} onClick={() => setOpen(i)} aria-label={f.alt || `Foto ${i + 1}`} data-no-hearts>
                  <Photo photo={f} sizes="(min-width: 1600px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" />
                </button>
              </motion.li>
            ))
          : placeholderRatios.map((r, i) => (
              <li key={i} className={c.masonryItem} style={{ aspectRatio: r }}>
                <PhotoPlaceholder index={i} />
              </li>
            ))}
      </ul>
      {open !== null && <Lightbox photos={fotos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </Chapter>
  )
}
