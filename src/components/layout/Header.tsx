import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navLinks, PageId } from '../../data/content'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from '../ui/ThemeToggle'

interface HeaderProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredPage, setHoveredPage] = useState<PageId | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = (page: PageId) => {
    onNavigate(page)
    setMobileOpen(false)
  }

  const handleMagneticMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14
    e.currentTarget.style.transform = `translate3d(${dx}px, ${dy}px, 0)`
  }

  const handleMagneticLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = ''
  }

  const activePillPage = hoveredPage ?? currentPage

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-line/50 bg-cream/90 shadow-soft backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="text-left focus:outline-none"
          aria-label="Co-Curricular Network home"
        >
          <Logo />
        </button>

        <nav
          className="hidden items-center gap-1 rounded-2xl border border-line/60 bg-cream/60 p-1 backdrop-blur-md lg:flex"
          aria-label="Main navigation"
          onMouseLeave={() => setHoveredPage(null)}
        >
          {navLinks.map((link) => {
            const isActive = currentPage === link.page
            const hasPill = activePillPage === link.page
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleLinkClick(link.page)}
                onMouseEnter={() => setHoveredPage(link.page)}
                onPointerMove={handleMagneticMove}
                onPointerLeave={handleMagneticLeave}
                className={`relative rounded-xl px-4 py-2 font-heading text-sm font-semibold transition-[color,transform] duration-150 ease-out ${
                  isActive ? 'text-ink' : 'text-ink/70 hover:text-ink'
                }`}
              >
                {hasPill && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 32,
                      mass: 0.85,
                    }}
                    className={`absolute inset-0 -z-10 rounded-xl border shadow-soft ${
                      isActive
                        ? 'border-line bg-surface'
                        : 'border-line/60 bg-surface/70'
                    }`}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="hidden lg:block">
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle className="h-9 w-9" />
          <button
            type="button"
            className="rounded-xl p-2 text-ink hover:bg-cream"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-line bg-cream lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = currentPage === link.page
                return (
                  <button
                    key={link.page}
                    type="button"
                    onClick={() => handleLinkClick(link.page)}
                    className={`relative rounded-xl px-4 py-3 text-left font-heading text-base font-semibold transition-colors ${
                      isActive ? 'text-ink' : 'text-ink/80'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-mobile-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-xl border border-line bg-surface shadow-soft"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                )
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
