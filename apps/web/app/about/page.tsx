"use client"

import { StatsGrid } from "@/components/stats-grid"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { cn } from "@workspace/ui/lib/utils"

import { ArrowLeft, ArrowRight, LayoutGrid, Send, Sparkle, Star, Zap } from "lucide-react"
import Image from "next/image"
import * as React from "react"

export default function Page() {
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
    <div className="flex flex-1 flex-col">
      <div className="container-wrapper flex-1 py-10">
        <div className="container space-y-28">
          <section className="flex flex-col gap-10 md:flex-row-reverse">
            <div className="bg-card relative min-h-[310px] rounded-lg border md:min-h-[435px] md:w-1/2 md:rounded-xl">
              <picture className="absolute inset-0 size-full">
                <source
                  media="(min-width:640px)"
                  srcSet="/bg-card-about-laptop.png"
                  width={610}
                  height={435}
                  className="size-full object-cover"
                />
                <Image
                  src="/bg-card-about-mobile.png"
                  alt="Banner background"
                  width={358}
                  height={310}
                  className="size-full object-cover"
                />
              </picture>

              <picture className="absolute inset-0 size-full">
                <source
                  media="(min-width:640px)"
                  srcSet="/bg-hero-about-laptop.png"
                  width={610}
                  height={435}
                  className="size-full object-cover"
                />
                <Image
                  src="/bg-hero-about-mobile.png"
                  alt="Banner background"
                  width={358}
                  height={310}
                  className="size-full object-cover"
                />
              </picture>
            </div>

            <div className={cn("flex flex-col justify-center px-0 md:w-1/2")}>
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h1 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Our Journey</h1>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Our story is one of continuous growth and evolution. We started as a small team with big dreams,
                  determined to create a real estate platform that transcended the ordinary. Over the years, we've
                  expanded our reach, forged valuable partnerships, and gained the trust of countless clients.
                </p>
              </div>

              <StatsGrid
                items={[
                  { value: "200+", label: "Happy Customers" },
                  { value: "10k+", label: "Properties For Clients" },
                  { value: "16+", label: "Years of Experience" },
                ]}
              />
            </div>
          </section>

          <section className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="relative flex flex-col justify-center gap-6">
              <div className="relative">
                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Our Values</h2>
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>
              </div>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Our story is one of continuous growth and evolution. We started as a small team with big dreams,
                determined to create a real estate platform that transcended the ordinary.
              </p>
            </div>

            <Card className="ring-ring/10 ring-8">
              <CardContent className="grid grid-cols-1 gap-4 p-12 md:grid-cols-2">
                <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:border-b md:pb-4">
                  <div className="flex flex-col gap-4 max-sm:border-b max-sm:pb-4 md:border-r md:pr-4">
                    <div className="flex flex-1 items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-purple-500! h-10 w-10 rounded-full border"
                      >
                        <Star className="size-5 text-purple-500" fill="currentColor" />
                      </Button>
                      <p className="text-xl font-semibold">Trust</p>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Trust is the cornerstone of every successful real estate transaction.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 max-sm:border-b max-sm:pb-4">
                    <div className="flex flex-1 items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-purple-500! h-10 w-10 rounded-full border"
                      >
                        <Star className="size-5 text-purple-500" fill="currentColor" />
                      </Button>
                      <p className="text-xl font-semibold">Excellence</p>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      We set the bar high for ourselves. From the properties we list to the services we provide.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-4 md:col-span-2 md:flex-row">
                  <div className="flex flex-col gap-4 max-sm:border-b max-sm:pb-4 md:border-r md:pr-4">
                    <div className="flex flex-1 items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-purple-500! h-10 w-10 rounded-full border"
                      >
                        <Star className="size-5 text-purple-500" fill="currentColor" />
                      </Button>
                      <p className="text-xl font-semibold">Client-Centric</p>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Your dreams and needs are at the center of our universe. We listen, understand.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex flex-1 items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="border-purple-500! h-10 w-10 rounded-full border"
                      >
                        <Star className="size-5 text-purple-500" fill="currentColor" />
                      </Button>
                      <p className="text-xl font-semibold">Our Commitment</p>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      We are dedicated to providing you with the highest level of service, professionalism, and support.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          <section className="flex flex-col gap-10">
            <div className="relative flex flex-col justify-center gap-6">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>
              <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Our Achievements</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Our story is one of continuous growth and evolution. We started as a small team with big dreams,
                determined to create a real estate platform that transcended the ordinary.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Card className="ring-ring/10 ring-8">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold">3+ Years of Excellence</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base">
                    With over 3 years in the industry, we've amassed a wealth of knowledge and experience.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="ring-ring/10 ring-8">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold">Happy Clients</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base">
                    Our greatest achievement is the satisfaction of our clients. Their success stories fuel our passion
                    for what we do.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="ring-ring/10 ring-8">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold">Industry Recognition</CardTitle>
                </CardHeader>

                <CardContent>
                  <CardDescription className="text-base">
                    We've earned the respect of our peers and industry leaders, with accolades and awards that reflect
                    our commitment to excellence.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="flex flex-col gap-10">
            <div className="relative flex flex-col justify-center gap-6">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>
              <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                Navigating the Estatein Experience
              </h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                At Estatein, we've designed a straightforward process to help you find and purchase your dream property
                with ease. Here's a step-by-step guide to how it all works.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 01</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>Discover a World of Possibilities</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      Your journey begins with exploring our carefully curated property listings. Use our intuitive
                      search tools to filter properties based on your preferences, including location,
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 02</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>Narrowing Down Your Choices</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      Once you've found properties that catch your eye, save them to your account or make a shortlist.
                      This allows you to compare and revisit your favorites as you make your decision.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 03</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>Personalized Guidance</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      Have questions about a property or need more information? Our dedicated team of real estate
                      experts is just a call or message away.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 04</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>See It for Yourself</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      Arrange viewings of the properties you're interested in. We'll coordinate with the property owners
                      and accompany you to ensure you get a firsthand look at your potential new home.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 05</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>Making Informed Decisions</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      Before making an offer, our team will assist you with due diligence, including property
                      inspections, legal checks, and market analysis. We want you to be fully informed.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <div className="border-l border-purple-500/50 px-4 py-2.5">
                  <p>Step 06</p>
                </div>

                <div className="relative">
                  <div className="to-border absolute left-0 top-0 h-px w-full bg-gradient-to-r from-purple-500/50" />
                  <div className="to-border absolute left-0 top-0 h-full w-px bg-gradient-to-b from-purple-500/50" />
                  <div className="bg-radial-[circle_at_left_top] flex flex-col gap-4 rounded-br-xl border from-purple-500/25 to-transparent to-15% p-10">
                    <p>Getting the Best Deal</p>
                    <p className="text-muted-foreground min-h-20 text-sm">
                      We'll help you negotiate the best terms and prepare your offer. Our goal is to secure the property
                      at the right price and on favorable terms.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="flex flex-col gap-10">
            <div className="relative flex flex-col justify-center gap-6">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>
              <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Meet the Estatein Team</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                At Estatein, our success is driven by the dedication and expertise of our team. Get to know the people
                behind our mission to make your real estate dreams a reality.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-4">
              <Card className="px-6">
                <picture className="relative size-full">
                  <source media="(min-width: 768px)" srcSet="/max-laptop.png" width={257} height={220} />
                  <img src="/max-mobile.png" alt="Max Mitchell" width={318} height={268} className="size-full" />
                </picture>

                <CardHeader className="text-center">
                  <CardTitle>Max Mitchell</CardTitle>
                  <CardDescription>Founder</CardDescription>
                </CardHeader>
                <CardFooter className="bg-input/30 flex items-center justify-between rounded-full border p-2.5 pl-4">
                  <p>Say Hello 👋</p>

                  <Button className="text-foreground h-9 w-9 rounded-full bg-purple-500">
                    <Send size={20} className="size-5" />
                  </Button>
                </CardFooter>
              </Card>

              <Card className="px-6">
                <picture className="relative size-full">
                  <source media="(min-width: 768px)" srcSet="/sara-laptop.png" width={257} height={220} />
                  <img src="/sara-mobile.png" alt="Sarah Johnson" width={318} height={268} className="size-full" />
                </picture>

                <CardHeader className="text-center">
                  <CardTitle>Sarah Johnson</CardTitle>
                  <CardDescription>Chief Real Estate Officer</CardDescription>
                </CardHeader>
                <CardFooter className="bg-input/30 flex items-center justify-between rounded-full border p-2.5 pl-4">
                  <p>Say Hello 👋</p>

                  <Button className="text-foreground h-9 w-9 rounded-full bg-purple-500">
                    <Send size={20} className="size-5" />
                  </Button>
                </CardFooter>
              </Card>

              <Card className="px-6">
                <picture className="relative size-full">
                  <source media="(min-width: 768px)" srcSet="/david-laptop.png" width={257} height={220} />
                  <img src="/david-mobile.png" alt="David Brown" width={318} height={268} className="size-full" />
                </picture>

                <CardHeader className="text-center">
                  <CardTitle>David Brown</CardTitle>
                  <CardDescription>Head of Property Management</CardDescription>
                </CardHeader>
                <CardFooter className="bg-input/30 flex items-center justify-between rounded-full border p-2.5 pl-4">
                  <p>Say Hello 👋</p>

                  <Button className="text-foreground h-9 w-9 rounded-full bg-purple-500">
                    <Send size={20} className="size-5" />
                  </Button>
                </CardFooter>
              </Card>

              <Card className="px-6">
                <picture className="relative size-full">
                  <source media="(min-width: 768px)" srcSet="/michael-laptop.png" width={257} height={220} />
                  <img src="/michael-mobile.png" alt="Michael Turner" width={318} height={268} className="size-full" />
                </picture>

                <CardHeader className="text-center">
                  <CardTitle>Michael Turner</CardTitle>
                  <CardDescription>Legal Counsel</CardDescription>
                </CardHeader>
                <CardFooter className="bg-input/30 flex items-center justify-between rounded-full border p-2.5 pl-4">
                  <p>Say Hello 👋</p>

                  <Button className="text-foreground h-9 w-9 rounded-full bg-purple-500">
                    <Send size={20} className="size-5" />
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </section>

          <section className="flex flex-col gap-10">
            <div className="relative flex flex-col justify-center gap-6">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>
              <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Our Valued Clients</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                At Estatein, we have had the privilege of working with a diverse range of clients across various
                industries. Here are some of the clients we've had the pleasure of serving
              </p>
            </div>

            <Carousel setApi={setApi}>
              <CarouselContent className="*:first:pr-4">
                <CarouselItem className="md:basis-1/2">
                  <Card className="ring-ring/10 ring-8">
                    <CardHeader className="flex items-center justify-between">
                      <div className="flex flex-col gap-1">
                        <p className="text-muted-foreground text-sm">Since 2019</p>
                        <p className="font-medium">ABC Corporation</p>
                      </div>

                      <Button variant="outline" className="h-12">
                        Visit Website
                      </Button>
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-4 divide-x">
                      <div>
                        <div className="text-muted-foreground flex gap-1">
                          <LayoutGrid size={16} className="mt-1 size-4" />
                          <span>Domain</span>
                        </div>
                        <p>Commercial Real Estate</p>
                      </div>
                      <div>
                        <div className="text-muted-foreground flex gap-1">
                          <Zap size={16} className="mt-1 size-4" />
                          <span>Category</span>
                        </div>
                        <p>Luxury Home Development</p>
                      </div>
                    </CardContent>

                    <CardFooter className="border-border mx-6 flex flex-col items-start gap-4 rounded-md border p-6">
                      <p className="text-muted-foreground">What They Said 🤗</p>
                      <p className="font-medium">
                        Estatein's expertise in finding the perfect office space for our expanding operations was
                        invaluable. They truly understand our business needs.
                      </p>
                    </CardFooter>
                  </Card>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Card className="ring-ring/10 ring-8">
                    <CardHeader className="flex items-center justify-between">
                      <div className="flex flex-col gap-1">
                        <p className="text-muted-foreground text-sm">Since 2019</p>
                        <p className="font-medium">GreenTech Enterprises</p>
                      </div>

                      <Button variant="outline" className="h-12">
                        Visit Website
                      </Button>
                    </CardHeader>

                    <CardContent className="grid grid-cols-2 gap-4 divide-x">
                      <div>
                        <div className="text-muted-foreground flex gap-1">
                          <LayoutGrid size={16} className="mt-1 size-4" />
                          <span>Domain</span>
                        </div>
                        <p>Commercial Real Estate</p>
                      </div>
                      <div>
                        <div className="text-muted-foreground flex gap-1">
                          <Zap size={16} className="mt-1 size-4" />
                          <span>Category</span>
                        </div>
                        <p>Luxury Home Development</p>
                      </div>
                    </CardContent>

                    <CardFooter className="border-border mx-6 flex flex-col items-start gap-4 rounded-md border p-6">
                      <p className="text-muted-foreground">What They Said 🤗</p>
                      <p className="font-medium">
                        Estatein's ability to identify prime retail locations helped us expand our brand presence. They
                        are a trusted partner in our growth.
                      </p>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              </CarouselContent>
            </Carousel>

            <div className="border-border flex items-center justify-between gap-4 border-t">
              <div className="hidden w-full gap-2.5 md:flex">
                <p>{current}</p>
                <span>of</span>
                <p>{count}</p>
              </div>

              <div className="flex items-center gap-2.5 pt-4 max-sm:w-full max-sm:justify-between">
                <Button
                  variant="outline"
                  className="h-11 w-11 rounded-full"
                  disabled={!canScrollPrev}
                  onClick={scrollPrev}
                >
                  <ArrowLeft />
                </Button>

                <div className="flex gap-2 md:hidden">
                  <p>{current}</p>
                  <span>of</span>
                  <p>{count}</p>
                </div>

                <Button
                  variant="outline"
                  className="h-11 w-11 rounded-full"
                  disabled={!canScrollNext}
                  onClick={scrollNext}
                >
                  <ArrowRight />
                </Button>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper bg-secondary/30 border-input/30 relative isolate mt-10 flex-1 overflow-hidden border-y py-12">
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
