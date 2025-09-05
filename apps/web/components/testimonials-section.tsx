"use client"

import { TestimonialCard } from "@/components/testimonial-card"
import { Button } from "@workspace/ui/components/button"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import { ArrowLeft, ArrowRight, Sparkle } from "lucide-react"
import * as React from "react"

const testimonials = [
  {
    id: "1",
    title: "Exceptional Service!",
    content:
      "Our experience with Estatein was outstanding. Their team's dedication and professionalism made finding our dream home a breeze. Highly recommended!",
    rating: 5,
    author: {
      name: "Wade Warren",
      location: "USA, California",
      avatarSrc: "/bg-testimonial-01.png",
      avatarFallback: "WW",
    },
  },
  {
    id: "2",
    title: "Efficient and Reliable",
    content:
      "Estatein provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
    rating: 5,
    author: {
      name: "Emelie Thomson",
      location: "USA, Florida",
      avatarSrc: "/bg-testimonial-02.png",
      avatarFallback: "ET",
    },
  },
  {
    id: "3",
    title: "Trusted Advisors",
    content:
      "The Estatein team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
    rating: 5,
    author: {
      name: "John Mans",
      location: "USA, Nevada",
      avatarSrc: "/bg-testimonial-03.png",
      avatarFallback: "JM",
    },
  },
]

function TestimonialsSection({ className, ...props }: React.ComponentProps<"div">) {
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

              <h2 className="text-foreground text-2xl md:text-4xl">What Our Clients Say</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose
                Estatein for their real estate needs.
              </p>
            </div>

            <Button variant="outline" className="hidden h-12 text-sm font-medium md:inline-flex">
              View All Testimonials
            </Button>
          </div>

          <Carousel setApi={setApi} className="mb-8 mt-10">
            <CarouselContent>
              {testimonials.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/3">
                  <TestimonialCard {...item} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="border-border flex items-center justify-between border-t py-4">
            <Button variant="outline" className="inline-flex h-12 text-sm font-medium md:hidden">
              View All Testimonials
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

export { TestimonialsSection }
