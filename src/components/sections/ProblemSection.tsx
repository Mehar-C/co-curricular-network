import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const timelineDates = [
  {
    date: 'OCT 12',
    label: 'Early bird announced',
    status: 'passed',
  },
  {
    date: 'OCT 24',
    label: 'Eligibility guide published',
    status: 'passed',
  },
  {
    date: 'NOV 02',
    label: 'Instagram story expires',
    status: 'passed',
  },
  {
    date: 'NOV 10',
    label: 'Round 1 submissions',
    status: 'passed',
  },
  {
    date: 'NOV 18',
    label: 'Registrations closed',
    status: 'closed',
  },
]

const noiseFragments = [
  { text: '24 open tabs', desktopPos: 'top-12 right-[12%]', rot: -6 },
  { text: 'Wait—due yesterday?', desktopPos: 'top-28 right-[26%]', rot: 5 },
  { text: 'IG story expired 2h ago', desktopPos: 'bottom-28 left-[6%]', rot: -4 },
  { text: 'Buried in school notice', desktopPos: 'top-20 left-[58%]', rot: 7 },
  { text: 'Wait, is Grade 10 eligible?', desktopPos: 'bottom-20 right-[8%]', rot: -5 },
]

export function ProblemSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const noiseRefs = useRef<(HTMLDivElement | null)[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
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

    // Desktop: Entrance while scrolling in + Pinned Chaos-to-Clarity choreography
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]
        const noises = noiseRefs.current.filter(Boolean) as HTMLDivElement[]

        gsap.set(cards, (i: number) => ({
          y: 45 + (i % 2) * 20,
          rotate: (i - 2) * 3.5,
          opacity: 0,
          scale: 0.94,
        }))
        gsap.set(noises, { opacity: 0.9, scale: 1 })

        // 1. Heading & body arrive early as the section enters the viewport
        gsap.fromTo(
          [headingRef.current, bodyRef.current],
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 20%',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        )

        // 2. While sticky, noise dissolves and timeline cards snap into clarity
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        })

        tl.to(
          noises,
          {
            opacity: 0,
            scale: 0.72,
            y: -24,
            stagger: 0.04,
            duration: 0.45,
            ease: 'power2.in',
          },
          0
        )

        tl.to(
          cards,
          {
            y: 0,
            rotate: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.07,
            duration: 0.55,
            ease: 'power3.out',
          },
          0.12
        )
      }, sectionRef)

      return () => ctx.revert()
    })

    // Mobile: Clean unpinned scroll reveals (touch-friendly, zero vertical trap)
    mm.add('(max-width: 767px)', () => {
      const ctx = gsap.context(() => {
        const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]

        gsap.fromTo(
          [headingRef.current, bodyRef.current],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        )

        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cards[0],
              start: 'top 85%',
              once: true,
            },
          }
        )
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-line bg-surface md:h-[175vh]"
    >
      <div className="relative flex min-h-screen items-center overflow-hidden py-20 sm:py-24 md:sticky md:top-0 md:h-screen">
      {/* Floating noise fragments (Desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        {noiseFragments.map((frag, idx) => (
          <div
            key={frag.text}
            ref={(el) => {
              noiseRefs.current[idx] = el
            }}
            style={{ transform: `rotate(${frag.rot}deg)` }}
            className={`absolute ${frag.desktopPos} rounded-full border border-line bg-cream/90 px-3.5 py-1.5 font-mono text-xs text-muted shadow-soft backdrop-blur-sm`}
          >
            {frag.text}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow Label */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-coral" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-coral sm:text-sm">
            THE PROBLEM
          </span>
        </div>

        {/* Huge Left-Aligned Sentence */}
        <h2
          ref={headingRef}
          className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          There&apos;s more out there for students.{' '}
          <span className="text-coral">It&apos;s time you found it.</span>
        </h2>

        {/* Supporting Line */}
        <p
          ref={bodyRef}
          className="mt-6 max-w-3xl text-base font-normal leading-relaxed text-body sm:mt-8 sm:text-xl"
        >
          Competitions, internships, programmes. They&apos;re out there, just scattered across Instagram pages, school notice boards and websites nobody checks. Most of the time you hear about one after registrations close.
        </p>

        {/* Mono dates snapping into alignment */}
        <div className="mt-12 border-t border-line pt-8 sm:mt-16 sm:pt-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
            The standard student discovery loop
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {timelineDates.map((item, idx) => {
              const isClosed = item.status === 'closed'
              return (
                <div
                  key={item.date}
                  ref={(el) => {
                    cardRefs.current[idx] = el
                  }}
                  className={`relative flex flex-col justify-between rounded-xl border p-4 font-mono will-change-transform ${
                    isClosed
                      ? 'col-span-2 border-coral/50 bg-coral/10 text-coral shadow-soft sm:col-span-1'
                      : 'border-line bg-cream text-ink'
                  }`}
                >
                  <span className="text-[11px] text-muted">{item.date}</span>
                  <div className="mt-4">
                    {isClosed ? (
                      <div className="space-y-1">
                        <span className="text-xs line-through opacity-70">
                          Final Deadline
                        </span>
                        <div className="inline-block rounded bg-coral px-2 py-0.5 text-xs font-bold text-white">
                          Registrations closed
                        </div>
                      </div>
                    ) : (
                      <span className="text-xs font-medium">{item.label}</span>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
