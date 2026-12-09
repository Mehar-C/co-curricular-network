import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, CheckCircle2, FileText, Sparkles } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    eyebrow: '2-MINUTE INTAKE',
    title: "Tell us what you're into.",
    desc: 'A two-minute form: your grade, your interests, what you want out of it.',
  },
  {
    num: '02',
    eyebrow: '30-MINUTE 1-ON-1 CALL',
    title: 'Talk to one of us.',
    desc: 'A 30-minute call. We bring five or six opportunities picked for you, with dates, fees and who can apply.',
  },
  {
    num: '03',
    eyebrow: 'YOUR ACTIONABLE ROADMAP',
    title: 'Leave with a plan.',
    desc: 'A written summary of what to register for first, the deadlines, and what to prepare. We check in after.',
  },
]

function StepArtifact({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="mt-6 rounded-xl border border-line bg-cream p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-muted">
          <span>GRADE</span>
          <span className="rounded bg-surface px-2 py-0.5 font-semibold text-ink border border-line">
            Grade 10
          </span>
        </div>
        <div className="mt-3 text-muted">INTERESTS</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {['STEM', 'MUN', 'Writing', 'Business'].map((tag, i) => (
            <span
              key={tag}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                i < 2
                  ? 'bg-coral text-white'
                  : 'border border-line bg-surface text-muted'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (index === 1) {
    return (
      <div className="mt-6 space-y-2 font-mono text-xs">
        {[
          { name: 'Conrad Challenge', meta: 'Nov 15 • Free entry' },
          { name: 'MOSMUN', meta: 'Oct 28 • Hybrid' },
          { name: 'Wharton Investment', meta: 'Sep 18 • Online' },
        ].map((item, i) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-xl border border-line bg-cream px-3.5 py-2.5"
            style={{ transform: `translateX(${i * 4}px)` }}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-coral shrink-0" />
              <span className="font-heading font-semibold text-ink">{item.name}</span>
            </div>
            <span className="text-[11px] text-muted">{item.meta}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="mt-6 rounded-xl border border-coral/30 bg-cream p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-line pb-2 text-ink font-semibold">
        <span className="flex items-center gap-1.5">
          <FileText className="h-3.5 w-3.5 text-coral" />
          Personal_Roadmap.pdf
        </span>
        <span className="text-[10px] text-teal">READY</span>
      </div>
      <div className="mt-3 space-y-2 text-body">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-3.5 w-3.5 text-coral shrink-0" />
          <span>Priority 1: Register by Nov 15</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 text-teal shrink-0" />
          <span>Follow-up check-in scheduled</span>
        </div>
      </div>
    </div>
  )
}

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setPrefersReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !trackRef.current) return

    const mm = gsap.matchMedia()

    // Desktop: Pinned horizontal storyboard scrub
    mm.add('(min-width: 768px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current!
        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - track.parentElement!.clientWidth)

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
          track,
          {
            x: () => -getScrollDistance(),
            ease: 'none',
            duration: 1,
          },
          0
        )

        if (progressBarRef.current) {
          tl.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none', duration: 1 },
            0
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      className="relative bg-cream md:h-[210vh]"
    >
      <div className="relative flex min-h-screen flex-col justify-center overflow-hidden py-20 sm:py-24 md:sticky md:top-0 md:h-screen">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-coral" aria-hidden="true" />
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted sm:text-sm">
            HOW IT WORKS
          </span>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Three steps to a personalized roadmap.
          </h2>
          <span className="hidden font-mono text-xs uppercase tracking-wider text-muted md:inline-block">
            Scroll to step through →
          </span>
        </div>

        {/* Horizontal progress bar (Desktop) */}
        <div className="relative mt-8 hidden h-0.5 w-full overflow-hidden rounded-full bg-line md:block">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-coral will-change-transform"
            style={{ transform: prefersReducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
          />
        </div>

        {/* Desktop: Horizontal Scrubbed Track / Mobile: Sticky Depth Stack */}
        <div className="mt-10 overflow-visible md:overflow-hidden">
          <div
            ref={trackRef}
            className="flex flex-col gap-6 md:flex-row md:gap-8 md:will-change-transform"
          >
            {steps.map((step, idx) => (
              <article
                key={step.num}
                style={{ top: `${5.5 + idx * 1.25}rem` }}
                className="sticky flex w-full shrink-0 flex-col justify-between rounded-2xl border border-line bg-surface p-6 shadow-card md:static md:w-[440px] lg:w-[480px] md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-coral">
                      STEP {step.num} // {step.eyebrow}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line bg-cream font-mono text-xs font-semibold text-ink">
                      {idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-xl font-bold text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base">
                    {step.desc}
                  </p>
                </div>

                <StepArtifact index={idx} />
              </article>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
