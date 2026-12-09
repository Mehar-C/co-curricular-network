import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CalendarCheck } from 'lucide-react'
import { siteConfig } from '../../data/content'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

export function BookingFinaleSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const stickyWrapRef = useRef<HTMLDivElement>(null)
  const portalRingRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLDivElement>(null)
  const slotRef = useRef<HTMLDivElement>(null)
  const dockedBtnRef = useRef<HTMLAnchorElement>(null)
  const { isReducedMotion } = useSmoothScroll()
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(isReducedMotion)
  }, [isReducedMotion])

  useEffect(() => {
    if (reduced || !sectionRef.current) return

    const getDeltaToSlot = (isMobile = false) => {
      const floating = document.getElementById('floating-book-session')
      const slot = slotRef.current
      const wrap = stickyWrapRef.current
      if (!floating || !slot || !wrap) {
        return { x: -window.innerWidth * 0.35, y: -window.innerHeight * 0.25 }
      }
      // Measure true resting bottom-right coordinates without GSAP transform
      const prevTransform = floating.style.transform
      floating.style.transform = 'none'
      const fRect = floating.getBoundingClientRect()
      floating.style.transform = prevTransform

      const sRect = slot.getBoundingClientRect()
      const wRect = wrap.getBoundingClientRect()

      // Scroll-independent viewport position of slot when wrap is sticky (desktop)
      // or centered at `end: 'center center'` (mobile)
      const slotCenterX = sRect.left - wRect.left + sRect.width / 2
      const slotCenterY = isMobile
        ? window.innerHeight / 2 + (sRect.top - wRect.top + sRect.height / 2 - wRect.height / 2)
        : sRect.top - wRect.top + sRect.height / 2

      return {
        x: slotCenterX - (fRect.left + fRect.width / 2),
        y: slotCenterY - (fRect.top + fRect.height / 2),
      }
    }

    const setDocked = (docked: boolean) => {
      const floating = document.getElementById('floating-book-session')
      const dockedBtn = dockedBtnRef.current
      if (floating) {
        floating.style.opacity = docked ? '0' : '1'
        floating.style.pointerEvents = docked ? 'none' : 'auto'
      }
      if (dockedBtn) {
        dockedBtn.style.opacity = docked ? '1' : '0'
        dockedBtn.style.pointerEvents = docked ? 'auto' : 'none'
      }
    }

    // Start undocked (floating button is active)
    setDocked(false)

    const mm = gsap.matchMedia()

    // Desktop: Sticky portal climax + actual bottom-right button flies in a curved arc, then docks into section
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const floating = document.getElementById('floating-book-session')

        gsap.set(portalRingRef.current, { scale: 0.25, opacity: 0.15 })
        gsap.set(line1Ref.current, { y: 40, opacity: 0 })
        gsap.set(line2Ref.current, { y: 55, opacity: 0 })
        gsap.set(subRef.current, { y: 24, opacity: 0 })

        // Early headline entrance as section approaches viewport
        gsap.to([line1Ref.current, line2Ref.current], {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'top 15%',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        })

        // Sticky climax scrub
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.45,
            invalidateOnRefresh: true,
            onEnter: () => setDocked(false),
            onLeave: () => setDocked(true),
            onEnterBack: () => setDocked(false),
            onLeaveBack: () => setDocked(false),
          },
        })

        tl.to(
          portalRingRef.current,
          {
            scale: 1.45,
            opacity: 0.55,
            duration: 0.75,
            ease: 'power2.out',
          },
          0
        ).to(
          subRef.current,
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
          },
          0.05
        )

        if (floating) {
          tl.to(
            floating,
            {
              keyframes: [
                {
                  x: () => getDeltaToSlot().x * 0.35,
                  y: () => getDeltaToSlot().y * 0.85 - 50,
                  rotation: 16,
                  scale: 1.08,
                  duration: 0.26,
                  ease: 'sine.inOut',
                },
                {
                  x: () => getDeltaToSlot().x * 1.08,
                  y: () => getDeltaToSlot().y * 1.1,
                  rotation: -8,
                  scale: 1.24,
                  duration: 0.26,
                  ease: 'sine.inOut',
                },
                {
                  x: () => getDeltaToSlot().x,
                  y: () => getDeltaToSlot().y,
                  rotation: 0,
                  scale: 1.2,
                  duration: 0.22,
                  ease: 'power3.out',
                },
              ],
            },
            0
          )
        }
      }, sectionRef)

      return () => {
        setDocked(false)
        const floating = document.getElementById('floating-book-session')
        if (floating) {
          gsap.set(floating, { clearProps: 'transform,x,y,rotation,scale' })
        }
        ctx.revert()
      }
    })

    // Mobile: Curved arc flight into center slot, then dock so it scrolls with the section
    mm.add('(max-width: 767px)', () => {
      const ctx = gsap.context(() => {
        const floating = document.getElementById('floating-book-session')

        gsap.fromTo(
          [line1Ref.current, line2Ref.current, subRef.current],
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              once: true,
            },
          }
        )

        if (floating) {
          gsap.to(floating, {
            keyframes: [
              {
                x: () => getDeltaToSlot(true).x * 0.35,
                y: () => getDeltaToSlot(true).y * 0.75 - 36,
                rotation: 14,
                scale: 1.05,
                duration: 0.4,
                ease: 'sine.inOut',
              },
              {
                x: () => getDeltaToSlot(true).x,
                y: () => getDeltaToSlot(true).y,
                rotation: 0,
                scale: 1.12,
                duration: 0.4,
                ease: 'power3.out',
              },
            ],
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'center center',
              scrub: 0.4,
              invalidateOnRefresh: true,
              onEnter: () => setDocked(false),
              onLeave: () => setDocked(true),
              onEnterBack: () => setDocked(false),
              onLeaveBack: () => setDocked(false),
            },
          })
        }
      }, sectionRef)

      return () => {
        setDocked(false)
        const floating = document.getElementById('floating-book-session')
        if (floating) {
          gsap.set(floating, { clearProps: 'transform,x,y,rotation,scale' })
        }
        ctx.revert()
      }
    })

    return () => mm.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} className="relative bg-navy text-white md:h-[165vh]">
      <div
        ref={stickyWrapRef}
        className="relative flex min-h-[88vh] items-center justify-center overflow-hidden px-4 py-24 sm:px-6 lg:px-8 md:sticky md:top-0 md:h-screen"
      >
        {/* Expanding Portal Ring + Ambient Coral/Teal Glow */}
        <div
          ref={portalRingRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-coral/35 will-change-transform sm:h-[740px] sm:w-[740px]"
          style={{
            background:
              'radial-gradient(circle, rgba(242,95,115,0.28) 0%, rgba(18,169,154,0.12) 45%, transparent 72%)',
            boxShadow: '0 0 120px rgba(242,95,115,0.25)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-white/80">
              YOUR NEXT STEP
            </span>
          </div>

          <h2 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span ref={line1Ref} className="block will-change-transform">
              One 30-minute call.
            </span>{' '}
            <span ref={line2Ref} className="block text-coral will-change-transform">
              A year of clarity.
            </span>
          </h2>

          <div ref={subRef} className="will-change-transform">
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-xl">
              Tell us your grade and what excites you in a two-minute form. We&apos;ll bring curated competitions, MUNs, and deadlines built around you—completely free.
            </p>
          </div>

          {/* Target slot where #floating-book-session lands and docks as the section scrolls to Footer */}
          <div
            ref={slotRef}
            className="mt-10 flex h-16 items-center justify-center sm:mt-12 sm:h-20"
          >
            <a
              ref={dockedBtnRef}
              href={siteConfig.calendly.url}
              target="_blank"
              rel="noreferrer"
              style={
                reduced
                  ? undefined
                  : { opacity: 0, pointerEvents: 'none' }
              }
              className="inline-flex scale-[1.12] items-center gap-3 rounded-full bg-coral px-5 py-3 text-sm font-bold text-white shadow-[0_12px_36px_-6px_rgba(242,95,115,0.7)] ring-2 ring-white/30 transition-colors duration-300 hover:bg-coral-light hover:shadow-[0_20px_48px_-4px_rgba(242,95,115,0.85)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral sm:scale-[1.2] sm:px-7 sm:py-3.5 sm:text-base"
              aria-label={siteConfig.calendly.label}
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-white">
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden />
              </span>
              <span className="tracking-tight">{siteConfig.calendly.label}</span>
            </a>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider text-white/55">
            <span>2-Min Form</span>
            <span aria-hidden>•</span>
            <span>1-on-1 Student Call</span>
            <span aria-hidden>•</span>
            <span>100% Free</span>
          </div>
        </div>
      </div>
    </section>
  )
}
