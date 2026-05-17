import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/components/home/HeroSection'
import { AboutSection } from '@/components/home/AboutSection'
import { ScheduleSection } from '@/components/home/ScheduleSection'
import { PromotionsSection } from '@/components/home/PromotionsSection'
import { TournamentsSection } from '@/components/home/TournamentsSection'
import { GallerySection } from '@/components/home/GallerySection'
import { LoyaltyBanner } from '@/components/home/LoyaltyBanner'
import { MapSection } from '@/components/home/MapSection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ScheduleSection />
        <PromotionsSection />
        <TournamentsSection />
        <GallerySection />
        <LoyaltyBanner />
        <MapSection />
      </main>
      <Footer />
    </>
  )
}
