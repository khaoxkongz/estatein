"use client"

import { PropertyCard } from "@/components/property-card"
import { Button } from "@workspace/ui/components/button"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import { ArrowLeft, ArrowRight, Bath, BedDouble, Hotel, Sparkle, Star } from "lucide-react"
import * as React from "react"

const properties = [
  {
    id: "1",
    title: "Seaside Serenity Villa",
    description: "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    price: "$550,000",
    imageSrc: "/bg-card-feature-01.png",
    imageAlt: "Featured Property 01",
    features: [
      {
        icon: BedDouble,
        label: "4-Bedroom",
      },
      {
        icon: Bath,
        label: "3-Bathroom",
      },
      {
        icon: Hotel,
        label: "Villa",
      },
    ],
  },
  {
    id: "2",
    title: "Metropolitan Haven",
    description: "A chic and fully-furnished 2-bedroom apartment with panoramic city views...",
    price: "$550,000",
    imageSrc: "/bg-card-feature-02.png",
    imageAlt: "Featured Property 02",
    features: [
      {
        icon: BedDouble,
        label: "2-Bedroom",
      },
      {
        icon: Bath,
        label: "2-Bathroom",
      },
      {
        icon: Hotel,
        label: "Villa",
      },
    ],
  },
  {
    id: "3",
    title: "Rustic Retreat Cottage",
    description: "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...",
    price: "$550,000",
    imageSrc: "/bg-card-feature-03.png",
    imageAlt: "Featured Property 03",
    features: [
      {
        icon: BedDouble,
        label: "3-Bedroom",
      },
      {
        icon: Bath,
        label: "3-Bathroom",
      },
      {
        icon: Hotel,
        label: "Villa",
      },
    ],
  },
]

function PropertiesSection({ className, ...props }: React.ComponentProps<"div">) {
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

              <h2 className="text-foreground text-xl md:text-4xl">Featured Properties</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional
                homes and investments available through Estatein.
              </p>
            </div>

            <Button variant="outline" className="hidden h-12 text-sm font-medium md:inline-flex">
              View All Properties
            </Button>
          </div>

          <Carousel setApi={setApi} className="mb-8 mt-10">
            <CarouselContent>
              {properties.map((item) => (
                <CarouselItem key={item.id} className="md:basis-1/3">
                  <PropertyCard
                    id={item.id}
                    title={item.title}
                    description={item.description}
                    price={item.price}
                    imageSrc={item.imageSrc}
                    imageAlt={item.imageAlt}
                    features={item.features}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="border-border flex items-center justify-between border-t py-4">
            <Button variant="outline" className="inline-flex h-12 text-sm font-medium md:hidden">
              View Property Details
            </Button>

            <div className="hidden items-center gap-2 text-sm font-medium md:flex">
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

export { PropertiesSection }
