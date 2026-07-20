import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { FeatureStrip } from "@/components/feature-strip"
import { MenuHighlights } from "@/components/menu-highlights"
import { StorySection } from "@/components/story-section"
import { Reviews } from "@/components/reviews"
import { LocationFooter } from "@/components/location-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <FeatureStrip />
        <MenuHighlights />
        <StorySection />
        <Reviews />
        <LocationFooter />
      </main>
    </div>
  )
}
