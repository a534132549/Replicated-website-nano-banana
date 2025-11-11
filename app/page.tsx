import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ImageUpload } from "@/components/image-upload"
import { CasesShowcase } from "@/components/cases-showcase"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <ImageUpload />
      <CasesShowcase />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  )
}
