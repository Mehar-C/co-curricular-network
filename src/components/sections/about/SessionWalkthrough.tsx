import { ArrowRight, Calendar, CheckCircle2, ClipboardList, MessageSquare, Sparkles } from 'lucide-react'
import { siteConfig } from '../../../data/content'

export function SessionWalkthrough() {
  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow */}
        <div className="mb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-muted font-semibold sm:text-sm">
            THE SESSION EXPERIENCE
          </span>
        </div>

        <h2 className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
          What a session looks like.
        </h2>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-stretch">
          
          {/* Copy: Before, During, After + Summary Card */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5 lg:pt-7">
            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-coral">
                  01 · BEFORE
                </span>
                <ClipboardList className="h-4 w-4 text-muted" aria-hidden />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base font-normal">
                Fill in the sign-up form: school, grade, interests, any awards, and what you want out of it. Someone from our Communications team is then informed and takes your session at a time of your convenience.
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-coral">
                  02 · DURING
                </span>
                <MessageSquare className="h-4 w-4 text-muted" aria-hidden />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base font-normal">
                Thirty minutes and one-on-one. We walk you through five or six opportunities picked for your interests and grade. We want you to choose at least two to go for.
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-center rounded-2xl border border-line bg-surface p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-coral">
                  03 · AFTER
                </span>
                <Sparkles className="h-4 w-4 text-muted" aria-hidden />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base font-normal">
                You get a written plan with the opportunities you picked, the deadlines and first steps, and how each one adds to your profile. Possible to also set up follow up dates.
              </p>
            </div>

            {/* Bottom Summary & CTA Card to balance the full-page report */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-coral/30 bg-surface p-6 shadow-soft">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                What&apos;s inside every report
              </p>
              <ul className="mt-3 space-y-2 text-sm text-body">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-coral" />
                  <span>4–6 vetted EOCs matched to your grade &amp; goals</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-coral" />
                  <span>Exact deadlines, fees, links &amp; format</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-coral" />
                  <span>Personalised remarks &amp; scheduled follow-up date</span>
                </li>
              </ul>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Calendar className="h-3.5 w-3.5 text-coral" />
                  30 mins · Online · Free
                </span>
                <a
                  href={siteConfig.calendly.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-xl bg-coral px-4 py-2 font-heading text-xs font-bold text-white shadow-soft transition-all hover:bg-coral-light hover:-translate-y-0.5"
                >
                  <span>Book yours</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Replica of Real One-to-One Session Report (Name redacted to Jane Doe) */}
          <div className="relative lg:col-span-7">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
              Sample Session Report
            </p>

            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-card">
              {/* Subtle watermark */}
              <img
                src="/ccn-logo.png"
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 opacity-[0.045] select-none object-contain"
              />

              <div className="relative z-10 p-5 sm:p-7">
                {/* Report Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/ccn-logo.png"
                      alt="CCN Logo"
                      className="h-9 w-9 shrink-0 object-contain"
                    />
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                        THE CO-CURRICULAR NETWORK
                      </p>
                      <h4 className="font-heading text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                        One-to-One Session Report
                      </h4>
                    </div>
                  </div>
                  <div className="text-right font-mono text-[10px] leading-snug text-slate-500">
                    <p>CCN-261103-JD</p>
                    <p>4 EOCs discussed</p>
                  </div>
                </div>

                {/* 4-Color Accent Bar */}
                <div className="mt-4 grid h-1 w-full grid-cols-4 overflow-hidden rounded-full">
                  <div className="bg-[#0B2545]" />
                  <div className="bg-[#D9535F]" />
                  <div className="bg-[#F29D29]" />
                  <div className="bg-[#0B7A75]" />
                </div>

                {/* 01 SESSION DETAILS */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    <span className="mr-1.5 text-[#F29D29]">01</span>
                    SESSION DETAILS
                  </p>
                  <div className="mt-2 grid grid-cols-1 border-t border-slate-200 text-[11px] sm:grid-cols-2">
                    <div className="flex gap-3 border-b border-slate-200 py-2 pr-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        STUDENT
                      </span>
                      <span className="font-semibold text-slate-900">Name Redacted</span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 sm:pl-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        GRADE
                      </span>
                      <span className="font-semibold text-slate-900">X</span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 pr-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        SCHOOL
                      </span>
                      <span className="font-semibold text-slate-900">
                        New Horizon International School
                      </span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 sm:pl-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        INTERESTS
                      </span>
                      <span className="font-semibold text-slate-900">
                        Model United Nations, STEM (Science, Technology, Engineering, Math)
                      </span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 pr-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        DATE &amp; TIME
                      </span>
                      <span className="font-semibold text-slate-900">
                        3 November 2026 · 8:00 pm
                      </span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 sm:pl-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        DURATION
                      </span>
                      <span className="font-semibold text-slate-900">30mins</span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 pr-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        MODE
                      </span>
                      <span className="font-semibold text-slate-900">Google Meet</span>
                    </div>
                    <div className="flex gap-3 border-b border-slate-200 py-2 sm:pl-3">
                      <span className="w-20 shrink-0 font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                        CALL TAKEN BY
                      </span>
                      <span className="font-semibold text-slate-900">
                        Kyna Pahwa, Kabir Chandhok Sekhon
                      </span>
                    </div>
                  </div>
                </div>

                {/* 02 EOCS DISCUSSED */}
                <div className="mt-5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    <span className="mr-1.5 text-[#0B7A75]">02</span>
                    EOCS DISCUSSED
                  </p>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full min-w-[460px] border-collapse text-left text-[10.5px]">
                      <thead>
                        <tr className="border-y border-slate-200 text-slate-400">
                          <th className="py-1.5 pr-2 font-medium">#</th>
                          <th className="py-1.5 pr-2 font-medium">EOC</th>
                          <th className="py-1.5 pr-2 font-medium">Important dates</th>
                          <th className="py-1.5 pr-2 font-medium">Mode · place</th>
                          <th className="py-1.5 pr-2 font-medium">Fee</th>
                          <th className="py-1.5 pr-2 font-medium">Link</th>
                          <th className="py-1.5 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200/80 text-slate-700">
                        <tr>
                          <td className="py-2 pr-2 font-mono text-slate-400">1</td>
                          <td className="py-2 pr-2 font-semibold text-slate-900">
                            Young Scientists Journal Organisation
                          </td>
                          <td className="py-2 pr-2">Rolling</td>
                          <td className="py-2 pr-2">Virtual · Online</td>
                          <td className="py-2 pr-2">Free</td>
                          <td className="py-2 pr-2 text-slate-600">ysjournal.com</td>
                          <td className="py-2 font-semibold text-slate-900">Recommended</td>
                        </tr>
                        <tr className="bg-slate-50/80">
                          <td className="py-2 pr-2 font-mono text-slate-400">2</td>
                          <td className="py-2 pr-2 font-semibold text-slate-900">
                            Breakthrough Junior Challenge Competition
                          </td>
                          <td className="py-2 pr-2">May – June</td>
                          <td className="py-2 pr-2">Virtual · Online</td>
                          <td className="py-2 pr-2">Free</td>
                          <td className="py-2 pr-2 text-slate-600">
                            breakthroughjuniorchallenge.org
                          </td>
                          <td className="py-2 font-semibold text-slate-900">Recommended</td>
                        </tr>
                        <tr>
                          <td className="py-2 pr-2 font-mono text-slate-400">3</td>
                          <td className="py-2 pr-2 font-semibold text-slate-900">
                            Kreativity League STEM Competition
                          </td>
                          <td className="py-2 pr-2">July – Dec</td>
                          <td className="py-2 pr-2">Hybrid · India</td>
                          <td className="py-2 pr-2">Free</td>
                          <td className="py-2 pr-2 text-slate-600">kreativityleague.com</td>
                          <td className="py-2 font-semibold text-slate-900">Recommended</td>
                        </tr>
                        <tr className="bg-slate-50/80">
                          <td className="py-2 pr-2 font-mono text-slate-400">4</td>
                          <td className="py-2 pr-2 font-semibold text-slate-900">
                            Fairgaze National MUN 5.0 Competition
                          </td>
                          <td className="py-2 pr-2">13 Dec 2026</td>
                          <td className="py-2 pr-2">Virtual · Online</td>
                          <td className="py-2 pr-2">Rs 999</td>
                          <td className="py-2 pr-2 text-slate-600">mun.fairgaze.com</td>
                          <td className="py-2 font-semibold text-slate-900">Recommended</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 03 REMARKS */}
                <div className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-[11px] leading-relaxed text-slate-700">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    <span className="mr-1.5 text-[#F29D29]">03</span>
                    REMARKS
                  </p>
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                      WHAT THE STUDENT WANTS
                    </p>
                    <p className="mt-0.5 text-slate-800">
                      Hands on experience (exposure), Building a tangible project (e.g., publishing research, launching an NGO/startup), Winning awards / Recognition
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                      REMARKS
                    </p>
                    <p className="mt-0.5 text-slate-800">
                      The session fulfilled two things, one helping Jane find EOCs for her own, personal portfolio and two her partnership with The Co-Curricular Network. As for her EOCs, Kyna says she is making remarkable progress for building her portfolio. Further she mentions, the meeting went great and smooth overall. It was also very interactive as Jane already knew about many competitions and looked forward to doing them. Kabir and team look forward to working with her.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                      NEXT STEPS
                    </p>
                    <p className="mt-0.5 text-slate-800">
                      Young scientists journal and The Breakthrough Junior Challenge were the two finalised EOCs. Jane is suggested to prepare for the competitions and research more about them. It will help her gain exposure, build her profile for college applications and develop unique skills. Feel free to ask us any doubts, any time!
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-slate-400">
                      FOLLOW-UP DATE
                    </p>
                    <p className="mt-0.5 font-semibold text-slate-900">1 May 2027</p>
                  </div>
                </div>

                {/* Report Footer */}
                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3 text-[10px] text-slate-400">
                  <span>The Co-Curricular Network · free one-to-one guidance for students</span>
                  <span>Page 1 of 1</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
