import { schoolsReached, type SchoolItem } from '../../data/content'

function SchoolCard({ school }: { school: SchoolItem }) {
  const isDarkTile = Boolean(school.darkTile)

  return (
    <div
      title={`${school.name} — ${school.location}`}
      className={`group flex h-16 shrink-0 items-center justify-center rounded-xl border px-5 transition-transform duration-200 hover:-translate-y-0.5 sm:h-20 sm:px-6 ${
        isDarkTile
          ? 'border-white/15 bg-navy shadow-soft'
          : school.logo
            ? 'border-line bg-white shadow-soft'
            : 'border-line bg-surface shadow-soft'
      }`}
    >
      {school.logo ? (
        <img
          src={school.logo}
          alt={`${school.name} logo`}
          loading="lazy"
          decoding="async"
          className="h-9 w-auto max-w-[140px] object-contain sm:h-11 sm:max-w-[165px]"
        />
      ) : (
        <div className="flex flex-col items-center justify-center px-1 text-center">
          <span className="whitespace-nowrap font-heading text-xs font-bold leading-tight text-ink sm:text-sm">
            {school.name}
          </span>
          <span className="mt-0.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-muted">
            {school.location}
          </span>
        </div>
      )}
    </div>
  )
}

export function SchoolsBelt() {
  return (
    <section
      aria-label="Schools reached by Co-Curricular Network"
      className="relative overflow-hidden border-b border-line bg-cream py-12 sm:py-16"
    >
      <div className="mx-auto mb-8 max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-coral" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-muted sm:text-sm">
              SCHOOLS WE&apos;VE REACHED
            </span>
          </div>
          <p className="font-mono text-[11px] text-muted sm:text-xs">
            Hover to pause
          </p>
        </div>
      </div>

      {/* Infinite marquee with soft side fades */}
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-cream to-transparent sm:w-24"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-cream to-transparent sm:w-24"
          aria-hidden="true"
        />

        <div className="animate-marquee-left flex items-center">
          <div className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6">
            {schoolsReached.map((school) => (
              <SchoolCard key={school.name} school={school} />
            ))}
          </div>
          <div
            className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
            aria-hidden="true"
          >
            {schoolsReached.map((school) => (
              <SchoolCard key={`dup-${school.name}`} school={school} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
