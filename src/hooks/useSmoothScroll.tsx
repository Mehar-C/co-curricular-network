import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type ScrollListener = (data: { progress: number; velocity: number; scroll: number }) => void

interface SmoothScrollContextValue {
  lenis: Lenis | null
  scrollTo: (target: string | number | HTMLElement, options?: { immediate?: boolean; offset?: number }) => void
  subscribe: (listener: ScrollListener) => () => void
  isReducedMotion: boolean
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  scrollTo: () => {},
  subscribe: () => () => {},
  isReducedMotion: false,
})

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null)
  const [isReducedMotion, setIsReducedMotion] = useState(false)
  const listenersRef = useRef<Set<ScrollListener>>(new Set())

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setIsReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (isReducedMotion) {
      setLenisInstance(null)
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      infinite: false,
    })

    setLenisInstance(lenis)

    const onScroll = ({
      progress,
      velocity,
      scroll,
    }: {
      progress: number
      velocity: number
      scroll: number
    }) => {
      ScrollTrigger.update()
      document.documentElement.style.setProperty('--scroll-progress', String(progress || 0))
      listenersRef.current.forEach((fn) => fn({ progress: progress || 0, velocity: velocity || 0, scroll }))
    }

    lenis.on('scroll', onScroll)

    const tick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Refresh ScrollTrigger once layout settles
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 150)

    return () => {
      window.clearTimeout(refreshId)
      gsap.ticker.remove(tick)
      lenis.off('scroll', onScroll)
      lenis.destroy()
      setLenisInstance(null)
    }
  }, [isReducedMotion])

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { immediate?: boolean; offset?: number }
    ) => {
      if (lenisInstance) {
        lenisInstance.scrollTo(target, {
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
        })
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' })
      } else if (typeof target === 'string') {
        const el = document.querySelector(target)
        el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' })
      } else {
        target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' })
      }
    },
    [lenisInstance]
  )

  const subscribe = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener)
    return () => {
      listenersRef.current.delete(listener)
    }
  }, [])

  return (
    <SmoothScrollContext.Provider
      value={{ lenis: lenisInstance, scrollTo, subscribe, isReducedMotion }}
    >
      {children}
    </SmoothScrollContext.Provider>
  )
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
