import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { statsData } from '../../data/content'

gsap.registerPlugin(ScrollTrigger)

function TextLoop({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [items.length])

  return (
    <div className="relative min-h-12 overflow-hidden sm:min-h-14">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="font-mono text-xs leading-snug text-muted sm:text-sm sm:leading-relaxed"
        >
          {items[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const barRefs = useRef<(HTMLDivElement | null)[]>([])
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([])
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

    // Desktop: Background watermark scrubbed to scroll; cards & counters auto-play on land
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]
        const bars = barRefs.current.filter(Boolean) as HTMLDivElement[]

        gsap.set(cards, { y: 40, opacity: 0, scale: 0.94 })
        gsap.set(bars, { scaleX: 0 })

        numberRefs.current.forEach((el) => {
          if (el) el.textContent = '0'
        })

        // Background watermark stays hooked to scroll
        if (watermarkRef.current) {
          gsap.fromTo(
            watermarkRef.current,
            { xPercent: 8 },
            {
              xPercent: -18,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.45,
                invalidateOnRefresh: true,
              },
            }
          )
        }

        // Cards, accent bars, and counters trigger automatically when landing on the section
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 65%',
          once: true,
          onEnter: () => {
            gsap.to(cards, {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              stagger: 0.14,
              ease: 'power3.out',
            })

            gsap.to(bars, {
              scaleX: 1,
              duration: 0.85,
              stagger: 0.14,
              delay: 0.1,
              ease: 'power2.out',
            })

            statsData.forEach((stat, idx) => {
              const numEl = numberRefs.current[idx]
              if (!numEl) return
              const proxy = { val: 0 }
              gsap.to(proxy, {
                val: stat.value,
                duration: 1.4,
                delay: idx * 0.14,
                ease: 'power3.out',
                onUpdate: () => {
                  numEl.textContent = String(Math.round(proxy.val))
                },
              })
            })
          },
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    // Mobile: Clean unpinned scroll reveal + counter
    mm.add('(max-width: 767px)', () => {
      const ctx = gsap.context(() => {
        const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[]
        gsap.fromTo(
          cards,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
              onEnter: () => {
                statsData.forEach((stat, idx) => {
                  const numEl = numberRefs.current[idx]
                  if (!numEl) return
                  const proxy = { val: 0 }
                  gsap.to(proxy, {
                    val: stat.value,
                    duration: 1.1,
                    delay: idx * 0.12,
                    ease: 'power3.out',
                    onUpdate: () => {
                      numEl.textContent = String(Math.round(proxy.val))
                    },
                  })
                })
              },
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
      className="relative border-y border-line bg-surface md:h-[180vh]"
    >
      <div className="relative flex min-h-screen items-center overflow-hidden py-20 sm:py-28 md:sticky md:top-0 md:h-screen">
        {/* Drifting kinetic background watermark */}
        <div
          ref={watermarkRef}
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-heading text-[16vw] font-black uppercase leading-none tracking-tighter text-ink/[0.03] will-change-transform"
          aria-hidden="true"
        >
          BY THE NUMBERS • IMPACT • REACH
        </div>

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-center gap-3">
            <span className="h-px w-8 bg-coral" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted sm:text-sm">
              THE SCALE SO FAR
            </span>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 sm:gap-8">
            {statsData.map((stat, idx) => (
              <div
                key={stat.label}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                className="flex flex-col text-left will-change-transform"
              >
                <div className="font-heading text-5xl font-extrabold tracking-tight text-ink sm:text-6xl lg:text-7xl">
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el
                    }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-coral">{stat.suffix}</span>
                </div>

                {/* Growing accent line */}
                <div className="mt-4 h-0.5 w-full overflow-hidden rounded-full bg-line">
                  <div
                    ref={(el) => {
                      barRefs.current[idx] = el
                    }}
                    className="h-full w-full origin-left bg-coral will-change-transform"
                  />
                </div>

                <div className="mt-4 font-heading text-base font-semibold text-ink sm:text-lg">
                  {stat.label}
                </div>

                <div className="mt-2">
                  <TextLoop items={stat.cycles} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
