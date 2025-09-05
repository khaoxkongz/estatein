import { FaqSection } from "@/components/faq-section"
import { FeatureGrid } from "@/components/feature-grid"
import { HeroCard } from "@/components/hero-card"
import { HeroContent } from "@/components/hero-content"
import { PropertiesSection } from "@/components/properties-section"
import { TestimonialsSection } from "@/components/testimonials-section"

import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { Sparkle } from "lucide-react"

export default function Page() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="mt-10 flex h-full flex-col px-4 md:mt-0 md:flex-row-reverse md:px-0">
        <HeroCard />
        <HeroContent
          className={cn(
            "md:bg-radial-[circle_at_center] bg-radial-[circle_at_top] from-purple-500/25 to-transparent to-25% md:to-75%",
            "xl:py-18 max-lg:px-12 md:px-8 md:py-12 lg:py-16"
          )}
        />
      </div>

      <FeatureGrid
        className="mx-4 mt-10 py-0 md:mx-0 md:mt-0"
        items={[
          {
            iconSrc: "/icon-store-circle.png",
            title: "Find Your Dream Home",
          },
          {
            iconSrc: "/icon-camera-circle.png",
            title: "Unlock Property Value",
          },
          {
            iconSrc: "/icon-property-circle.png",
            title: "Effortless Property Management",
          },
          {
            iconSrc: "/icon-sun-circle.png",
            title: "Smart Investments, Informed Decisions",
          },
        ]}
      />

      <PropertiesSection className="mt-20 md:mt-40" />
      <TestimonialsSection />
      <FaqSection />

      <div className="container-wrapper border-input/30 bg-secondary/30 relative isolate mt-10 flex-1 overflow-hidden border-0 py-12">
        <picture className="absolute left-0 top-0 -z-10 md:bottom-0">
          <source media="(min-width: 768px)" srcSet="/bg-card-cta-left-laptop.png" width={474} height={258} />
          <img src="/bg-card-cta-left-mobile.png" alt="" width={263} height={394} />
        </picture>

        <picture className="absolute bottom-0 right-0 -z-10">
          <source media="(min-width: 768px)" srcSet="/bg-card-cta-right-laptop.png" width={555} height={259} />
          <img src="/bg-card-cta-right-mobile.png" alt="" width={347} height={167} />
        </picture>

        <div className="container">
          <section className="theme-container flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="relative flex flex-col gap-2.5">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>

              <h2 className="text-pretty text-2xl md:text-4xl">Start Your Real Estate Journey Today</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Your dream property is just a click away. Whether you're looking for a new home, a strategic investment,
                or expert real estate advice, Estatein is here to assist you every step of the way. Take the first step
                towards your real estate goals and explore our available properties or get in touch with our team for
                personalized assistance.
              </p>
            </div>

            <Button size="lg" className="h-12 w-full md:w-auto">
              Explore Properties
            </Button>
          </section>
        </div>
      </div>
    </div>
  )
}
