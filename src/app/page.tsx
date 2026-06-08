import HeroSection from '@/components/HeroSection'
import BrandsSection from '@/components/BrandsSection'
import WhatWeDoSection from '@/components/WhatWeDoSection'
import FeaturedProjectsSection from '@/components/FeaturedProjectsSection'
import CurrentProjectsSection from '@/components/CurrentProjectsSection'
import ContactFormSection from '@/components/ContactFormSection' // Import çakıldı

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandsSection />
      <WhatWeDoSection />
      <FeaturedProjectsSection />
      <CurrentProjectsSection />
      {/* Gelecekte Supabase ile beslenecek İletişim Form Alanı */}
      <ContactFormSection />
    </>
  )
}