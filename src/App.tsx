import { AnimatePresence, MotionConfig } from 'motion/react'
import { useState } from 'react'
import { Fireflies } from './components/ambient/Fireflies'
import { Grain } from './components/ambient/Grain'
import { HoldHearts } from './components/ambient/HoldHearts'
import { ProgressBar } from './components/ambient/ProgressBar'
import { BackgroundLayers } from './components/base/BackgroundLayers'
import { Altibajos } from './components/chapters/Altibajos'
import { ApareceTu } from './components/chapters/ApareceTu'
import { Contador } from './components/chapters/Contador'
import { DiosMeEscucho } from './components/chapters/DiosMeEscucho'
import { Galeria } from './components/chapters/Galeria'
import { Gate } from './components/chapters/Gate'
import { Gracias } from './components/chapters/Gracias'
import { MisErrores } from './components/chapters/MisErrores'
import { Orgullo } from './components/chapters/Orgullo'
import { PrimeraNoche } from './components/chapters/PrimeraNoche'
import { Promesas } from './components/chapters/Promesas'
import { PruebaDeDios } from './components/chapters/PruebaDeDios'
import { PuntoMasBajo } from './components/chapters/PuntoMasBajo'
import { TuEresLuz } from './components/chapters/TuEresLuz'
import { TuPena } from './components/chapters/TuPena'
import { ActiveChapterProvider } from './hooks/useActiveChapter'

export default function App() {
  const [started, setStarted] = useState(false)

  const start = () => {
    window.scrollTo(0, 0)
    document.documentElement.classList.remove('locked')
    setStarted(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <ActiveChapterProvider started={started}>
        <BackgroundLayers />
        <Fireflies />
        <main className="story" inert={!started}>
          <PuntoMasBajo />
          <DiosMeEscucho />
          <Altibajos />
          <MisErrores />
          <ApareceTu />
          <PrimeraNoche />
          <TuPena />
          <TuEresLuz />
          <Orgullo />
          <PruebaDeDios />
          <Promesas />
          <Contador />
          <Galeria />
          <Gracias />
        </main>
        {started && <ProgressBar />}
        <HoldHearts />
        <Grain />
        <AnimatePresence>{!started && <Gate key="gate" onStart={start} />}</AnimatePresence>
      </ActiveChapterProvider>
    </MotionConfig>
  )
}
