"use client"

import { FaqSection } from "@/components/faq-section"
import { zodResolver } from "@hookform/resolvers/zod"
import { Alert, AlertDescription } from "@workspace/ui/components/alert"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@workspace/ui/components/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { Textarea } from "@workspace/ui/components/textarea"
import { cn } from "@workspace/ui/lib/utils"

import { AlertCircle, AreaChart, ArrowLeft, ArrowRight, Bath, BedDouble, MapPin, Sparkle, Zap } from "lucide-react"
import Image from "next/image"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const formSchema = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Invalid email address.",
  }),
  phone: z.string().min(10, {
    message: "Phone number must be at least 10 characters.",
  }),
  selectedProperty: z.string(),
  message: z.string().optional(),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions.",
  }),
})

export default function Page() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      selectedProperty: "",
      message: "",
      agreeToTerms: false,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }

  const [open, setOpen] = React.useState(false)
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
    <div className="flex flex-1 flex-col py-4 md:p-10">
      <div className="container-wrapper mb-5 flex-1">
        <div className="container">
          <section className="theme-container flex w-full items-center justify-between md:items-end">
            <div className="flex items-center gap-2 md:gap-5">
              <h1>Seaside Serenity Villa</h1>

              <Badge variant="outline" className="p-2 max-sm:rounded-full">
                <MapPin />
                <span className="hidden md:inline-block">Malibu, California</span>
              </Badge>
            </div>

            <p className="flex justify-between text-sm max-sm:gap-1.5 md:flex-col">
              <span className="text-muted-foreground">Price</span>
              <span className="text-lg md:text-2xl">$1,250,000</span>
            </p>
          </section>
        </div>
      </div>

      <div className="container-wrapper mb-20 flex-1">
        <div className="container">
          <section className="theme-container bg-card flex w-full flex-col items-center justify-center gap-2.5 rounded-lg border p-4 md:p-10">
            <div className="bg-background hidden grid-cols-9 gap-2 rounded-md border p-2.5 md:grid">
              <Image
                src="/property-detail-picture-01.png"
                alt="Property Detail 01"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 1,
                })}
                onClick={() => api?.scrollTo(0)}
              />
              <Image
                src="/property-detail-picture-02.png"
                alt="Property Detail 02"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 2,
                })}
                onClick={() => api?.scrollTo(1)}
              />
              <Image
                src="/property-detail-picture-03.png"
                alt="Property Detail 03"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 3,
                })}
                onClick={() => api?.scrollTo(2)}
              />
              <Image
                src="/property-detail-picture-04.png"
                alt="Property Detail 04"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 4,
                })}
                onClick={() => api?.scrollTo(3)}
              />
              <Image
                src="/property-detail-picture-05.png"
                alt="Property Detail 05"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 5,
                })}
                onClick={() => api?.scrollTo(4)}
              />
              <Image
                src="/property-detail-picture-06.png"
                alt="Property Detail 06"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 6,
                })}
                onClick={() => api?.scrollTo(5)}
              />
              <Image
                src="/property-detail-picture-07.png"
                alt="Property Detail 07"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 7,
                })}
                onClick={() => api?.scrollTo(6)}
              />
              <Image
                src="/property-detail-picture-08.png"
                alt="Property Detail 08"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 8,
                })}
                onClick={() => api?.scrollTo(7)}
              />
              <Image
                src="/property-detail-picture-09.png"
                alt="Property Detail 09"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 9,
                })}
                onClick={() => api?.scrollTo(8)}
              />
            </div>

            <Carousel setApi={setApi}>
              <CarouselContent>
                <CarouselItem
                  className="md:basis-1/2"
                  onClick={() => {
                    setOpen(true)
                    setCurrent(0)
                  }}
                >
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem
                  className="md:basis-1/2"
                  onClick={() => {
                    setOpen(true)
                    setCurrent(1)
                  }}
                >
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem className="md:basis-1/2">
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
              </CarouselContent>
            </Carousel>

            <div className="bg-background flex items-center justify-center gap-2 rounded-full p-2">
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

              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: count }, (_, index) => (
                  <div
                    key={index}
                    className={`h-1 w-4 rounded-full ${index + 1 === current ? "bg-purple-500" : "bg-muted"}`}
                  />
                ))}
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

            <div className="flex w-full justify-between gap-5 self-start max-sm:flex-col">
              <Card className="h-fit w-full">
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                  <CardDescription>
                    Discover your own piece of paradise with the Seaside Serenity Villa. T With an open floor plan,
                    breathtaking ocean views from every room, and direct access to a pristine sandy beach, this property
                    is the epitome of coastal living.
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-2 gap-4 border-t py-4 md:grid-cols-3 md:divide-x">
                    <div className="flex flex-col gap-2">
                      <div className="text-muted-foreground flex items-center gap-1.5 text-sm [&>svg]:size-4">
                        <BedDouble className="-mt-1" />
                        <span>Bedrooms</span>
                      </div>

                      <p>04</p>
                    </div>

                    <div className="flex flex-col gap-2 md:px-4">
                      <div className="text-muted-foreground flex items-center gap-1.5 text-sm [&>svg]:size-4">
                        <Bath className="-mt-1" />
                        <span>Bathrooms</span>
                      </div>

                      <p>03</p>
                    </div>

                    <div className="flex flex-col gap-2 max-sm:col-span-2 max-sm:border-t max-sm:pt-4 md:px-4">
                      <div className="text-muted-foreground flex items-center gap-1.5 text-sm [&>svg]:size-4">
                        <AreaChart className="-mt-1" />
                        <span>Area</span>
                      </div>

                      <p>2,500 Square Feet</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Key Features and Amenities</CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col gap-2">
                  <Badge className="bg-linear-to-r from-background relative rounded-none border-none bg-transparent to-transparent px-4 py-3.5 [&>svg]:size-4">
                    <div className="bg-primary absolute inset-x-0 start-0 h-full w-px" />
                    <Zap />
                    <span>Expansive oceanfront terrace for outdoor entertaining</span>
                  </Badge>
                  <Badge className="bg-linear-to-r from-background relative rounded-none border-none bg-transparent to-transparent px-4 py-3.5 [&>svg]:size-4">
                    <div className="bg-primary absolute inset-x-0 start-0 h-full w-px" />
                    <Zap />
                    <span>Gourmet kitchen with top-of-the-line appliances</span>
                  </Badge>
                  <Badge className="bg-linear-to-r from-background relative rounded-none border-none bg-transparent to-transparent px-4 py-3.5 [&>svg]:size-4">
                    <div className="bg-primary absolute inset-x-0 start-0 h-full w-px" />
                    <Zap />
                    <span>Private beach access for morning strolls and sunset views</span>
                  </Badge>
                  <Badge className="bg-linear-to-r from-background relative rounded-none border-none bg-transparent to-transparent px-4 py-3.5 [&>svg]:size-4">
                    <div className="bg-primary absolute inset-x-0 start-0 h-full w-px" />
                    <Zap />
                    <span>Master suite with a spa-inspired bathroom and ocean-facing balcony</span>
                  </Badge>
                  <Badge className="bg-linear-to-r from-background relative rounded-none border-none bg-transparent to-transparent px-4 py-3.5 [&>svg]:size-4">
                    <div className="bg-primary absolute inset-x-0 start-0 h-full w-px" />
                    <Zap />
                    <span>Private garage and ample storage space</span>
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper mb-20 flex-1">
        <div className="container">
          <section className="theme-container flex gap-5 max-sm:flex-col md:gap-10">
            <div className="relative flex w-full flex-col gap-2 md:w-1/3">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>

              <h2 className="text-foreground text-pretty text-2xl md:text-4xl">Inquire About Seaside Serenity Villa</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Interested in this property? Fill out the form below, and our real estate experts will get back to you
                with more details, including scheduling a viewing and answering any questions you may have.
              </p>
            </div>

            <Card className="w-full py-0">
              <CardContent className="px-0">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center gap-4 p-5 md:p-10">
                    <div className="grid w-full grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem className="gap-4">
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter First Name" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem className="gap-4">
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter Last Name" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="gap-4">
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your Email" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem className="gap-4">
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Enter Phone Number" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="selectedProperty"
                      render={({ field }) => (
                        <FormItem className="w-full gap-4">
                          <FormLabel>Selected Property</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Input
                                type="tel"
                                placeholder="Seaside Serenity Villa, Malibu, California"
                                className="placeholder:text-foreground h-12 pr-12"
                                {...field}
                              />
                              <div className="text-foreground pointer-events-none absolute inset-y-0 end-2 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                <MapPin size={20} />
                              </div>
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem className="w-full gap-4">
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter your Message here.."
                              className="w-full resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex w-full flex-1 flex-col items-center gap-2 md:flex-row md:justify-between">
                      <FormField
                        control={form.control}
                        name="agreeToTerms"
                        render={({ field }) => {
                          return (
                            <FormItem className="flex w-full flex-1 items-center gap-2">
                              <FormControl>
                                <Checkbox
                                  checked={field.value}
                                  onCheckedChange={(checked) => {
                                    field.onChange(checked)
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                I agree with Terms of Use and Privacy Policy
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />

                      <Button type="submit" className="h-12 w-full md:w-auto">
                        Send Your Message
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>

      <div className="container-wrapper flex-1">
        <div className="container">
          <section className="theme-container">
            <div className="relative flex w-full flex-col gap-2">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>

              <h2 className="text-foreground text-pretty text-2xl md:text-4xl">Comprehensive Pricing Details</h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                At Estatein, transparency is key. We want you to have a clear understanding of all costs associated with
                your property investment. Below, we break down the pricing for Seaside Serenity Villa to help you make
                an informed decision
              </p>
            </div>

            <Alert className="mb-5 mt-10 [&>svg]:translate-y-px">
              <AlertCircle />
              <AlertDescription>
                The figures provided above are estimates and may vary depending on the property, location, and
                individual circumstances.
              </AlertDescription>
            </Alert>

            <div className="relative grid w-full gap-4 md:grid-cols-[calc(var(--spacing)*32)_1fr] md:gap-10">
              <p className="flex flex-col gap-1.5 md:items-start">
                <span className="text-muted-foreground text-sm">Listing Price</span>
                <span className="text-lg md:text-2xl">$1,250,000</span>
              </p>

              <div className="grid gap-10 md:col-start-2">
                <Card>
                  <CardHeader className="grid grid-cols-2">
                    <CardTitle>Additional Fees</CardTitle>

                    <Button variant="outline" className="w-fit justify-self-end">
                      Learn More
                    </Button>
                  </CardHeader>

                  <CardContent className="grid gap-4 divide-y md:grid-cols-2">
                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Property Transfer Tax</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$25,000</p>

                        <Badge variant="outline">Based on the sale price and local regulations</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Legal Fees</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$3,000</p>

                        <Badge variant="outline">Approximate cost for legal services, including title transfer</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Home Inspection</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$500</p>

                        <Badge variant="outline">Recommended for due diligence</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Property Insurance</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$1,200</p>

                        <Badge variant="outline">Annual cost for comprehensive property insurance</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Mortgage Fees</p>

                      <div className="flex gap-2">
                        <p className="text-xl">Varies</p>

                        <Badge variant="outline">If applicable, consult with your lender for specific details</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="grid grid-cols-2">
                    <CardTitle>Monthly Costs</CardTitle>

                    <Button variant="outline" className="w-fit justify-self-end">
                      Learn More
                    </Button>
                  </CardHeader>

                  <CardContent className="grid gap-4 divide-y">
                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Property Taxes</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$1,250</p>

                        <Badge variant="outline">
                          Approximate monthly property tax based on the sale price and local rates
                        </Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Homeowners' Association Fee</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$300</p>

                        <Badge variant="outline">Monthly fee for common area maintenance and security</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="grid grid-cols-2">
                    <CardTitle>Total Initial Costs</CardTitle>

                    <Button variant="outline" className="w-fit justify-self-end">
                      Learn More
                    </Button>
                  </CardHeader>

                  <CardContent className="grid gap-4 divide-y md:grid-cols-2">
                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Listing Price</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$1,250,000</p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Additional Fees</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$29,700</p>

                        <Badge variant="outline">Property transfer tax, legal fees, inspection, insurance</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4 md:border-b-0">
                      <p className="text-muted-foreground text-sm">Down Payment</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$250,000</p>

                        <Badge variant="outline">20%</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Mortgage Amount</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$1,000,000</p>

                        <Badge variant="outline">If applicable</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="grid grid-cols-2">
                    <CardTitle>Monthly Expenses</CardTitle>

                    <Button variant="outline" className="w-fit justify-self-end">
                      Learn More
                    </Button>
                  </CardHeader>

                  <CardContent className="grid gap-4 divide-y md:grid-cols-2">
                    <div className="flex flex-col gap-2 py-4 pt-0">
                      <p className="text-muted-foreground text-sm">Property Taxes</p>

                      <p className="text-xl">$25,000</p>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Homeowners' Association Fee</p>

                      <p className="text-xl">$300</p>
                    </div>

                    <div className="flex flex-col gap-2 py-4 md:border-b-0">
                      <p className="text-muted-foreground text-sm">Mortgage Payment</p>

                      <div className="flex gap-2">
                        <p className="text-xl">Varies based on terms and interest rate</p>

                        <Badge variant="outline">If applicable</Badge>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 py-4">
                      <p className="text-muted-foreground text-sm">Property Insurance</p>

                      <div className="flex gap-2">
                        <p className="text-xl">$100</p>

                        <Badge variant="outline">Approximate monthly cost</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </div>
      </div>

      <FaqSection className="mt-16 md:mt-32" />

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

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="mx-auto sm:max-w-4xl">
          <DialogHeader>
            <DialogTitle className="sr-only">Are you absolutely sure?</DialogTitle>
            <DialogDescription className="sr-only">
              This action cannot be undone. This will permanently delete your account and remove your data from our
              servers.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col items-center gap-2">
            <Carousel setApi={setApi}>
              <CarouselContent>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-02.png"
                    alt="Property Detail 02"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
                <CarouselItem>
                  <Image
                    src="/property-detail-picture-01.png"
                    alt="Property Detail 01"
                    width={613}
                    height={531}
                    className="size-full object-cover"
                  />
                </CarouselItem>
              </CarouselContent>
            </Carousel>

            <div className="bg-background grid grid-cols-9 gap-2 rounded-md border p-2.5">
              <Image
                src="/property-detail-picture-01.png"
                alt="Property Detail 01"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 1,
                })}
              />
              <Image
                src="/property-detail-picture-02.png"
                alt="Property Detail 02"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 2,
                })}
              />
              <Image
                src="/property-detail-picture-03.png"
                alt="Property Detail 03"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 3,
                })}
              />
              <Image
                src="/property-detail-picture-04.png"
                alt="Property Detail 04"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 4,
                })}
              />
              <Image
                src="/property-detail-picture-05.png"
                alt="Property Detail 05"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 5,
                })}
              />
              <Image
                src="/property-detail-picture-06.png"
                alt="Property Detail 06"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 6,
                })}
              />
              <Image
                src="/property-detail-picture-07.png"
                alt="Property Detail 07"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 7,
                })}
              />
              <Image
                src="/property-detail-picture-08.png"
                alt="Property Detail 08"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 8,
                })}
              />
              <Image
                src="/property-detail-picture-09.png"
                alt="Property Detail 09"
                width={128}
                height={77}
                className={cn("h-[77px] w-full rounded-md", {
                  "border-primary border": current === 9,
                })}
              />
            </div>

            <div className="bg-background flex items-center justify-center gap-2 rounded-full p-2">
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

              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: count }, (_, index) => (
                  <div
                    key={index}
                    className={`h-1 w-4 rounded-full ${index + 1 === current ? "bg-purple-500" : "bg-muted"}`}
                  />
                ))}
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
        </DialogContent>
      </Dialog>
    </div>
  )
}
