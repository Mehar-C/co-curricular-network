import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { BookSession } from './components/ui/BookSession'
import { HomePage } from './components/sections/HomePage'
import { AboutPage } from './components/sections/AboutPage'
import { JoinPage } from './components/sections/JoinPage'
import { PageId } from './data/content'
import { SmoothScrollProvider, useSmoothScroll } from './hooks/useSmoothScroll'

const PAGE_ORDER: Record<PageId, number> = {
  home: 0,
  about: 1,
  join: 2,
}

function getPageFromHash(): PageId {
  const hash = window.location.hash.toLowerCase()
  if (hash.includes('about')) return 'about'
  if (hash.includes('join')) return 'join'
  return 'home'
}

const pageVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '10vw' : '-10vw',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 },
      opacity: { duration: 0.25, ease: 'easeOut' },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? '-10vw' : '10vw',
    opacity: 0,
    transition: {
      x: { duration: 0.22, ease: [0.4, 0, 1, 1] },
      opacity: { duration: 0.18, ease: 'easeIn' },
    },
  }),
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash)
  const [direction, setDirection] = useState<number>(1)
  const prevPageRef = useRef<PageId>(currentPage)
  const { scrollTo, isReducedMotion } = useSmoothScroll()

  useEffect(() => {
    const handleHashChange = () => {
      const next = getPageFromHash()
      const prev = prevPageRef.current
      if (next !== prev) {
        setDirection(PAGE_ORDER[next] >= PAGE_ORDER[prev] ? 1 : -1)
        prevPageRef.current = next
        setCurrentPage(next)
        scrollTo(0, { immediate: true })
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [scrollTo])

  const navigateTo = (page: PageId) => {
    if (page === currentPage) {
      scrollTo(0)
      return
    }
    const dir = PAGE_ORDER[page] >= PAGE_ORDER[currentPage] ? 1 : -1
    setDirection(dir)
    prevPageRef.current = page
    setCurrentPage(page)
    window.location.hash = page === 'home' ? '' : `#${page}`
    scrollTo(0, { immediate: true })
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main id="main-content" className="overflow-x-clip">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            custom={direction}
            variants={isReducedMotion ? undefined : pageVariants}
            initial={isReducedMotion ? false : 'enter'}
            animate="center"
            exit={isReducedMotion ? undefined : 'exit'}
            onAnimationComplete={() => {
              ScrollTrigger.refresh()
            }}
          >
            {currentPage === 'home' && (
              <HomePage onNavigateAbout={() => navigateTo('about')} />
            )}
            {currentPage === 'about' && <AboutPage />}
            {currentPage === 'join' && <JoinPage />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} />
      <BookSession />
    </>
  )
}

function App() {
  return (
    <SmoothScrollProvider>
      <AppContent />
    </SmoothScrollProvider>
  )
}

export default App
