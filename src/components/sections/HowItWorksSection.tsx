import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  {
    num: '01',
    title: "Tell us what you're into.",
    desc: 'A two-minute form: your grade, your interests, what you want out of it.',
  },
  {
    num: '02',
    title: 'Talk to one of us.',
    desc: 'A 30-minute call. We bring five or six opportunities picked for you, with dates, fees and who can apply.',
  },
  {
    num: '03',
    title: 'Leave with a plan.',
    desc: 'A written summary of what to register for first, the deadlines, and what to prepare. We check in after.',
  },
]

export function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 35%'],
  })

  // Clean solid line that fills with scroll
  const lineWidth = useTransform(scrollYProgress, [0, 0.85], ['0%', '100%'])

  return (
    <section ref={containerRef} className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow */}
        <div className="mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-muted font-semibold sm:text-sm">
            HOW IT WORKS
          </span>
        </div>

        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Three steps to a personalized roadmap.
        </h2>

        {/* Horizontal line that fills as you scroll */}
        <div className="relative mt-16 mb-12 hidden md:block">
          <div className="h-0.5 w-full bg-line" />
          <motion.div
            style={{ width: lineWidth }}
            className="absolute top-0 left-0 h-0.5 bg-coral"
          />
        </div>

        {/* 3 Steps */}
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.12 }}
              className="relative flex flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-coral">
                  STEP {step.num}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-cream text-xs font-semibold text-ink font-mono">
                  {idx + 1}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body font-normal">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
