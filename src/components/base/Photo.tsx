import { useState, type CSSProperties } from 'react'
import { historia } from '../../content/historia.es'
import { fallbackSrc, srcSet, type PhotoEntry } from '../../lib/photos'
import s from './base.module.css'

interface Props {
  photo: PhotoEntry | null
  /** atributo sizes del <img>, ej: "(min-width: 1024px) 40vw, 90vw" */
  sizes: string
  className?: string
  /** solo para la primera foto visible */
  priority?: boolean
  /** variación de color del placeholder */
  index?: number
}

/** Foto que llena su contenedor (el contenedor define la proporción). */
export function Photo({ photo, sizes, className, priority, index = 0 }: Props) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  if (!photo) return <PhotoPlaceholder className={className} index={index} />

  if (failed) {
    return (
      <div className={`${s.photo} ${s.placeholder} ${className ?? ''}`} data-tone={index % 4}>
        <span className={s.placeholderText}>{historia.ui.fotoNoCarga}</span>
      </div>
    )
  }

  const style: CSSProperties = photo.blur ? { backgroundImage: `url(${photo.blur})` } : {}

  return (
    <div className={`${s.photo} ${className ?? ''}`} style={style}>
      <picture>
        <source type="image/avif" srcSet={srcSet(photo, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={srcSet(photo, 'webp')} sizes={sizes} />
        <img
          src={fallbackSrc(photo)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          draggable={false}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={loaded ? s.imgLoaded : s.img}
          style={{ objectPosition: photo.focalPoint ?? '50% 50%' }}
        />
      </picture>
    </div>
  )
}

export function PhotoPlaceholder({ className, index = 0 }: { className?: string; index?: number }) {
  return (
    <div className={`${s.photo} ${s.placeholder} ${className ?? ''}`} data-tone={index % 4} role="img" aria-label={historia.ui.fotoAqui}>
      <svg className={s.placeholderIcon} viewBox="0 0 24 24" aria-hidden>
        <path
          d="M12 20s-7-4.3-7-9.4A3.9 3.9 0 0 1 8.9 6.6c1.3 0 2.4.7 3.1 1.6.7-.9 1.8-1.6 3.1-1.6A3.9 3.9 0 0 1 19 10.6C19 15.7 12 20 12 20z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>
      <span className={s.placeholderText}>{historia.ui.fotoAqui}</span>
    </div>
  )
}
