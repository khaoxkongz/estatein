import { AnimatedShinyText } from "@/components/magicui/animated-shiny-text"
import { StatsGrid } from "@/components/stats-grid"

import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

import * as React from "react"

function HeroContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("flex w-full flex-1 flex-col justify-center", className)} {...props}>
      <div className="relative flex flex-col gap-4">
        <div className="-mt-18.5 xl:-right-18 relative md:absolute md:-right-16 md:top-2.5 md:mt-0 lg:-right-28">
          <Image
            src="/circular-logo-icon.png"
            alt="Circular Logo"
            width={117}
            height={117}
            className="h-[117px] w-[117px] md:h-[129px] md:w-[129px]"
          />
        </div>

        <AnimatedShinyText className="shadow-xs inline-flex w-fit items-center rounded-full border px-4 py-1 transition ease-out hover:duration-300">
          <span>✨ Introducing Estatein</span>
          <ArrowRight className="ml-1 size-3 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
        </AnimatedShinyText>
        <h1 className="text-foreground max-w-[20ch] text-pretty text-2xl font-semibold md:text-4xl">
          Discover Your Dream Property with Estatein
        </h1>
        <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
          Your journey to finding the perfect property begins here. Explore our listings to find the home that matches
          your dreams.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 md:mt-[60px] md:flex-row md:gap-5">
        <Button size="lg" variant="outline" className="h-12 w-full text-sm md:w-auto md:text-base">
          Learn More
        </Button>
        <Button size="lg" className="h-12 w-full text-sm md:w-auto md:text-base">
          Browse Properties
        </Button>
      </div>

      <StatsGrid
        items={[
          { value: "200+", label: "Happy Customers" },
          { value: "10k+", label: "Properties For Clients" },
          { value: "16+", label: "Years of Experience" },
        ]}
      />
    </div>
  )
}

export { HeroContent }
