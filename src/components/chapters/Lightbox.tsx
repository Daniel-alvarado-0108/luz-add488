import { animate, AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { historia } from '../../content/historia.es'
import { fallbackSrc, srcSet, type PhotoEntry } from '../../lib/photos'
import c from './Lightbox.module.css'

interface Props {
  photos: PhotoEntry[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}

/** Visor a pantalla completa: swipe para pasar, tocar para zoom, arrastrar abajo para cerrar. Flechas y Esc en PC. */
export function Lightbox({ photos, index, onIndex, onClose }: Props) {
  const [zoomed, setZoomed] = useState(false)
  const [dir, setDir] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const y = useMotionValue(0)
  const backdrop = useTransform(y, [-300, 0, 300], [0.35, 1, 0.35])
  const photo = photos[index]

  const go = (d: 1 | -1) => {
    const next = index + d
    if (next < 0 || next >= photos.length) return
    setDir(d)
    setZoomed(false)
    onIndex(next)
  }

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    document.documentElement.classList.add('locked')
    closeRef.current?.focus()
    return () => {
      document.documentElement.classList.remove('locked')
      prevFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (zoomed) return
    const { x: ox, y: oy } = info.offset
    if (Math.abs(oy) > Math.abs(ox) && (Math.abs(oy) > 110 || Math.abs(info.velocity.y) > 600)) return onClose()
    if (ox < -70 || info.velocity.x < -500) go(1)
    else if (ox > 70 || info.velocity.x > 500) go(-1)
    animate(y, 0)
  }

  return createPortal(
    <motion.div
      className={c.root}
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt || 'Foto'}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      data-no-hearts
    >
      <motion.div className={c.backdrop} style={{ opacity: backdrop }} onClick={onClose} />

      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.div
          key={photo.id}
          className={c.stage}
          custom={dir}
          initial={{ opacity: 0, x: dir * 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: dir * -80 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          drag
          dragDirectionLock={!zoomed}
          dragSnapToOrigin={!zoomed}
          dragElastic={zoomed ? 0.2 : 0.7}
          dragConstraints={zoomed ? { left: -300, right: 300, top: -400, bottom: 400 } : { left: 0, right: 0, top: 0, bottom: 0 }}
          onDragEnd={onDragEnd}
          style={{ y: zoomed ? undefined : y }}
        >
          <motion.picture
            className={c.picture}
            animate={{ scale: zoomed ? 2.2 : 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onTap={() => setZoomed((z) => !z)}
          >
            <source type="image/avif" srcSet={srcSet(photo, 'avif')} sizes="100vw" />
            <source type="image/webp" srcSet={srcSet(photo, 'webp')} sizes="100vw" />
            <img src={fallbackSrc(photo)} alt={photo.alt} className={c.img} draggable={false} />
          </motion.picture>
        </motion.div>
      </AnimatePresence>

      <div className={c.topBar}>
        <span className={c.count}>
          {index + 1} / {photos.length}
        </span>
        <button ref={closeRef} type="button" className={c.btn} onClick={onClose} aria-label={historia.ui.cerrar}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {index > 0 && (
        <button type="button" className={`${c.btn} ${c.nav} ${c.prev}`} onClick={() => go(-1)} aria-label={historia.ui.anterior}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}
      {index < photos.length - 1 && (
        <button type="button" className={`${c.btn} ${c.nav} ${c.next}`} onClick={() => go(1)} aria-label={historia.ui.siguiente}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      )}

      {photo.caption && <p className={c.caption}>{photo.caption}</p>}
    </motion.div>,
    document.body,
  )
}
