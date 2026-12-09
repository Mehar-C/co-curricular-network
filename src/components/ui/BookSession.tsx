import { useEffect, useRef } from 'react'
import { CalendarCheck } from 'lucide-react'
import { siteConfig } from '../../data/content'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

const RING_RADIUS = 16
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS

export function BookSession() {
  const { subscribe, isReducedMotion } = useSmoothScroll()
  const circleRef = useRef<SVGCircleElement>(null)
  const innerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const updateProgress = (progress: number) => {
      if (circleRef.current) {
        const clamped = Math.max(0, Math.min(1, progress))
        circleRef.current.style.strokeDashoffset = String(
          RING_CIRCUMFERENCE * (1 - clamped)
        )
      }
    }

    const unsub = subscribe(({ progress }) => updateProgress(progress))

    const onNativeScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0
      updateProgress(progress)
    }
    window.addEventListener('scroll', onNativeScroll, { passive: true })

    return () => {
      unsub()
      window.removeEventListener('scroll', onNativeScroll)
    }
  }, [subscribe])

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (isReducedMotion || e.pointerType !== 'mouse' || !innerRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.12
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.12
    innerRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
  }

  const handlePointerLeave = () => {
    if (innerRef.current) {
      innerRef.current.style.transform = ''
    }
  }

  return (
    <a
      id="floating-book-session"
      href={siteConfig.calendly.url}
      target="_blank"
      rel="noreferrer"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="fixed bottom-5 right-4 z-40 inline-flex max-w-[calc(100vw-2rem)] items-center rounded-full bg-coral px-5 py-3 text-sm font-bold text-white shadow-[0_12px_36px_-6px_rgba(242,95,115,0.7)] ring-2 ring-white/30 transition-[background-color,box-shadow] duration-300 hover:bg-coral-light hover:shadow-[0_20px_48px_-4px_rgba(242,95,115,0.85)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral active:scale-95 sm:bottom-8 sm:right-8 sm:px-7 sm:py-3.5 sm:text-base will-change-transform"
      aria-label={siteConfig.calendly.label}
    >
      <span
        ref={innerRef}
        className="inline-flex items-center gap-3 transition-transform duration-150 ease-out"
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
          <svg
            className="absolute inset-0 h-9 w-9 -rotate-90"
            viewBox="0 0 38 38"
            aria-hidden
          >
            <circle
              cx="19"
              cy="19"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="2.2"
            />
            <circle
              ref={circleRef}
              cx="19"
              cy="19"
              r={RING_RADIUS}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={RING_CIRCUMFERENCE}
            />
          </svg>
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden />
        </span>
        <span className="tracking-tight">{siteConfig.calendly.label}</span>
      </span>
    </a>
  )
}
