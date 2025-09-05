"use client"

import { FaqCard } from "@/components/faq-card"

import { Button } from "@workspace/ui/components/button"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import { ArrowLeft, ArrowRight, Sparkle } from "lucide-react"
import * as React from "react"

const faqs = [
  {
    id: "1",
    title: "How do I search for properties on Estatein?",
    description: "Learn how to use our user-friendly search tools to find properties that match your criteria.",
  },
  {
    id: "2",
    title: "What documents do I need to sell my property through Estatein?",
    description: "Find out about the necessary documentation for listing your property with us.",
  },
  {
    id: "3",
    title: "How can I contact an Estatein agent?",
    description: "Discover the different ways you can get in touch with our experienced agents.",
  },
]

function FaqSection({ className, ...props }: React.ComponentProps<"div">) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const onSelect = React.useCallback((api: CarouselApi) => {
    if (!api) return
    setCanScrollPrev(api.canScrollPrev())
    setCanScrollNext(api.canScrollNext())
  }, [])

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev()
  }, [api])

  const scrollNext = React.useCallback(() => {
    api?.scrollNext()
  }, [api])

  React.useEffect(() => {
    if (!api) return
    onSelect(api)
    api.on("reInit", onSelect)
    api.on("select", onSelect)

    return () => {
      api?.off("select", onSelect)
    }
  }, [api, onSelect])

  React.useEffect(() => {
    if (!api) {
      return
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  }, [api])

  return (
    <div className={cn("container-wrapper section-soft mt-10 flex-1 pb-6", className)} {...props}>
      <div className="container">
        <section className="theme-container">
          <div className="flex items-center justify-between">
            <div className="relative flex flex-col gap-2">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>

              <h2 className="text-foreground text-pretty text-2xl md:text-4xl">Frequently Asked Questions</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Find answers to common questions about Estatein's services, property listings, and the real estate
                process. We're here to provide clarity and assist you every step of the way.
              </p>
            </div>

            <Button variant="outline" className="hidden h-12 text-sm font-medium md:inline-flex">
              View All FAQ's
            </Button>
          </div>

          <Carousel setApi={setApi} className="mb-8 mt-10">
            <CarouselContent>
              {faqs.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/3">
                  <FaqCard {...item} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="border-border flex items-center justify-between border-t py-4">
            <Button variant="outline" className="inline-flex h-12 text-sm md:hidden">
              View All FAQ's
            </Button>

            <div className="hidden items-center gap-2 text-sm md:flex">
              <p className="text-foreground">{current}</p>
              <span>of</span>
              <p>{count}</p>
            </div>

            <div className="flex gap-2">
              <Button
                data-slot="carousel-previous"
                size="icon"
                variant="outline"
                className="rounded-full"
                disabled={!canScrollPrev}
                onClick={scrollPrev}
              >
                <ArrowLeft />
                <span className="sr-only">Previous slide</span>
              </Button>

              <div className="text-muted-foreground flex items-center gap-1 md:hidden">
                <p className="text-foreground">{current}</p>
                <span>of</span>
                <p>{count}</p>
              </div>

              <Button
                data-slot="carousel-next"
                size="icon"
                variant="outline"
                className="rounded-full"
                disabled={!canScrollNext}
                onClick={scrollNext}
              >
                <ArrowRight />
                <span className="sr-only">Next slide</span>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export { FaqSection }
