import { KeyholeHero } from './KeyholeHero'
import { ProblemSection } from './ProblemSection'
import { SchoolsBelt } from './SchoolsBelt'
import { HowItWorksSection } from './HowItWorksSection'
import { StatsSection } from './StatsSection'
import { StudentVoicesSection } from './StudentVoicesSection'
import { BookingFinaleSection } from './BookingFinaleSection'

interface HomePageProps {
  onNavigateAbout: () => void
}

export function HomePage({ onNavigateAbout }: HomePageProps) {
  return (
    <div className="min-h-screen">
      <KeyholeHero onNavigateAbout={onNavigateAbout} />
      <ProblemSection />
      <SchoolsBelt />
      <HowItWorksSection />
      <StatsSection />
      <StudentVoicesSection />
      <BookingFinaleSection />
    </div>
  )
}
