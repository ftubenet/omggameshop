import { Navbar } from '@/components/navbar'
import { HeroCarousel } from '@/components/hero-carousel'
import { FeaturesSection } from '@/components/features-section'
import { ScreenshotsSection } from '@/components/screenshots-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroCarousel />
      <FeaturesSection />
      <ScreenshotsSection />
      <Footer />
    </>
  )
}
