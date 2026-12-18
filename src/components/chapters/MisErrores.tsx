import { historia } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader, Screens } from '../base/Reveal'

const t = historia.errores

export function MisErrores() {
  return (
    <Chapter id="errores">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      <Screens items={t.pantallas} short />
    </Chapter>
  )
}
