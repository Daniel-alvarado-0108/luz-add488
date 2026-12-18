import type { CSSProperties } from 'react'
import type { PhotoEntry } from '../../lib/photos'
import { Photo } from './Photo'
import s from './base.module.css'

interface Props {
  photo: PhotoEntry | null
  sizes: string
  index?: number
  /** inclinación en grados */
  tilt?: number
  className?: string
  style?: CSSProperties
  priority?: boolean
}

export function Polaroid({ photo, sizes, index = 0, tilt = 0, className, style, priority }: Props) {
  const ratio = photo ? (photo.orientation === 'landscape' ? '4 / 3' : photo.orientation === 'square' ? '1 / 1' : '4 / 5') : '4 / 5'
  return (
    <figure className={`${s.polaroid} ${className ?? ''}`} style={{ '--tilt': `${tilt}deg`, ...style } as CSSProperties}>
      <div className={s.polaroidImage} style={{ aspectRatio: ratio }}>
        <Photo photo={photo} sizes={sizes} index={index} priority={priority} />
      </div>
      {photo?.caption && <figcaption className={s.polaroidCaption}>{photo.caption}</figcaption>}
    </figure>
  )
}
