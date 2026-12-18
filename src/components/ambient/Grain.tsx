import s from './ambient.module.css'

/** Textura de grano estática (se pinta una vez, no se anima). */
export function Grain() {
  return <div className={s.grain} aria-hidden />
}
