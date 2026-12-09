import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { studentVoices } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

export function StudentVoicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const slideRefs = useRef<(HTMLDivElement | null)[]>([])
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return

    const mm = gsap.matchMedia()

    // Desktop: Sticky scroll-scrubbed quote deck
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[]
        const total = slides.length
        if (total === 0) return

        // First quote starts visible; subsequent quotes wait below
        slides.forEach((slide, i) => {
          gsap.set(slide, {
            opacity: i === 0 ? 1 : 0,
            y: i === 0 ? 0 : 48,
            scale: i === 0 ? 1 : 0.96,
          })
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.45,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                total - 1,
                Math.floor(self.progress * total)
              )
              setActiveIndex(idx)
            },
          },
        })

        if (progressRef.current) {
          tl.fromTo(
            progressRef.current,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none', duration: 1 },
            0
          )
        }

        // Transition between quotes evenly across the scroll timeline
        const segment = 1 / total
        for (let i = 0; i < total - 1; i++) {
          const t = (i + 1) * segment - segment * 0.25
          tl.to(
            slides[i],
            {
              opacity: 0,
              y: -48,
              scale: 0.96,
              duration: segment * 0.35,
              ease: 'power2.in',
            },
            t
          ).to(
            slides[i + 1],
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: segment * 0.4,
              ease: 'power2.out',
            },
            t + segment * 0.18
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [prefersReducedMotion])

  const total = studentVoices.length

  return (
    <section
      ref={sectionRef}
      className="relative bg-cream md:h-[260vh]"
    >
      <div className="relative flex min-h-screen flex-col justify-center overflow-hidden py-24 sm:py-28 md:sticky md:top-0 md:h-screen">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Eyebrow + Live Story Counter */}
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-coral" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted sm:text-sm">
                STUDENT VOICES
              </span>
            </div>
            <span className="hidden font-mono text-xs font-semibold text-coral md:inline-block">
              0{activeIndex + 1} / 0{total}
            </span>
          </div>

          {/* Desktop: Scroll-Scrubbed Stage */}
          <div className="relative hidden min-h-[260px] items-center justify-center md:flex">
            {studentVoices.map((voice, idx) => (
              <div
                key={voice.author}
                ref={(el) => {
                  slideRefs.current[idx] = el
                }}
                className="absolute inset-0 flex flex-col items-center justify-center space-y-6 text-center will-change-transform"
              >
                <blockquote className="font-heading text-3xl font-bold leading-snug text-ink lg:text-5xl">
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <div className="font-mono text-sm uppercase tracking-wider text-muted">
                  — {voice.author}, {voice.classInfo}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: Clean Vertical Quote Stack */}
          <div className="space-y-6 md:hidden">
            {studentVoices.map((voice) => (
              <div
                key={voice.author}
                className="rounded-2xl border border-line bg-surface p-6 shadow-soft"
              >
                <blockquote className="font-heading text-xl font-bold leading-snug text-ink">
                  &ldquo;{voice.quote}&rdquo;
                </blockquote>
                <div className="mt-4 font-mono text-xs uppercase tracking-wider text-coral">
                  — {voice.author}, {voice.classInfo}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Scroll Progress Track */}
          <div className="mx-auto mt-14 hidden max-w-xs md:block">
            <div className="h-0.5 w-full overflow-hidden rounded-full bg-line">
              <div
                ref={progressRef}
                className="h-full w-full origin-left bg-coral will-change-transform"
                style={{ transform: prefersReducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-wider text-muted">
              Scroll to read voices
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
