import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { TrackRecord } from '@/components/sections/TrackRecord'
import { Pricing } from '@/components/sections/Pricing'
import { CTABanner } from '@/components/sections/CTABanner'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <Hero />
      <HowItWorks />
      <TrackRecord />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  )
}
