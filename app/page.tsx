import { Navbar } from "@/components/flowai/navbar"
import { Hero } from "@/components/flowai/hero"
import { DashboardPreview } from "@/components/flowai/dashboard-preview"
import FeaturesSection from "@/components/flowai/sections/features"
import HowItWorksSection from "@/components/flowai/sections/how-it-works"
import PricingSection from "@/components/flowai/sections/pricing"
import { Footer } from "@/components/flowai/footer"

export default function Page() {
  return (
    <main className="min-h-dvh overflow-hidden">
      {/* Hero Section with gradient background */}
      <div className="relative">
        {/* Ambient background */}
        <div 
          aria-hidden 
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.85 0.12 85 / 0.08), transparent),
              linear-gradient(to bottom, oklch(0.11 0.005 285), oklch(0.11 0.005 285))
            `
          }}
        />
        
        <div className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8">
          <Navbar />
          <Hero />
          <DashboardPreview />
        </div>
      </div>

      {/* Feature sections with subtle separators */}
      <div className="relative">
        <FeaturesSection />
        
        {/* Subtle divider */}
        <div className="mx-auto max-w-4xl px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
        
        <HowItWorksSection />
        
        {/* Subtle divider */}
        <div className="mx-auto max-w-4xl px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>
        
        <PricingSection />
      </div>

      <Footer />
    </main>
  )
}
