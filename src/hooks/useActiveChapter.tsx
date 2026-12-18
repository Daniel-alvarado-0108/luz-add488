import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ChapterId } from '../theme/chapters'

type Active = ChapterId | 'gate'

interface Ctx {
  active: Active
  register: (el: HTMLElement) => () => void
}

const ActiveChapterContext = createContext<Ctx | null>(null)

/** Detecta qué capítulo cruza la línea central de la pantalla. */
export function ActiveChapterProvider({ started, children }: { started: boolean; children: ReactNode }) {
  const [active, setActive] = useState<Active>('gate')
  const observer = useRef<IntersectionObserver | null>(null)
  const pending = useRef(new Set<HTMLElement>())

  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.chapter as ChapterId)
        }
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    )
    pending.current.forEach((el) => observer.current!.observe(el))
    return () => observer.current?.disconnect()
  }, [])

  const register = useCallback((el: HTMLElement) => {
    pending.current.add(el)
    observer.current?.observe(el)
    return () => {
      pending.current.delete(el)
      observer.current?.unobserve(el)
    }
  }, [])

  const current: Active = started ? (active === 'gate' ? 'bajo' : active) : 'gate'
  const value = useMemo(() => ({ active: current, register }), [current, register])

  return (
    <ActiveChapterContext.Provider value={value}>
      {children}
    </ActiveChapterContext.Provider>
  )
}

export function useActiveChapter() {
  const ctx = useContext(ActiveChapterContext)
  if (!ctx) throw new Error('useActiveChapter fuera del provider')
  return ctx
}
