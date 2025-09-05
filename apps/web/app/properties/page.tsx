// TODO: Move logic where component that need to use "use client" into a separate file

"use client"

import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@workspace/ui/components/carousel"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select"
import { Separator } from "@workspace/ui/components/separator"
import { Textarea } from "@workspace/ui/components/textarea"
import { cn } from "@workspace/ui/lib/utils"

import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowLeft, ArrowRight, Box, Calendar, Camera, House, Mail, MapPin, Phone, Search, Sparkle } from "lucide-react"
import * as React from "react"
import { useForm } from "react-hook-form"
import { z } from "zod"

const properties = [
  {
    id: "1",
    title: "Seaside Serenity Villa",
    description: "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood...",
    badge: "Coastal Escapes - Where Waves Beckon",
    price: "$550,000",
    imageSrc: "/bg-card-feature-01.png",
    imageAlt: "Featured Property 01",
  },
  {
    id: "2",
    title: "Metropolitan Haven",
    description: "A chic and fully-furnished 2-bedroom apartment with panoramic city views...",
    price: "$550,000",
    badge: "Urban Oasis - Life in the Heart of the City",
    imageSrc: "/bg-card-feature-02.png",
    imageAlt: "Featured Property 02",
  },
  {
    id: "3",
    title: "Rustic Retreat Cottage",
    description: "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community...",
    price: "$550,000",
    badge: "Countryside Charm - Escape to Nature's Embrace",
    imageSrc: "/bg-card-feature-03.png",
    imageAlt: "Featured Property 03",
  },
]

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
  preferredLocation: z.string(),
  propertyType: z.string(),
  noOfBathrooms: z.string(),
  noOfBedrooms: z.string(),
  budget: z.string(),
  preferredContactMethod: z.object({
    phone: z.string().optional(),
    email: z.string().optional(),
  }),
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
      preferredLocation: "",
      propertyType: "",
      noOfBathrooms: "",
      noOfBedrooms: "",
      budget: "",
      preferredContactMethod: {
        phone: "",
        email: "",
      },
      message: "",
      agreeToTerms: false,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }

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
      <div className="container-wrapper section-soft bg-radial-[circle_at_left_top] flex-1 border-b from-purple-500/25 to-transparent to-15% py-10 md:min-h-[400px] md:py-24 md:pb-36">
        <div className="container space-y-16">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>
                <h1 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Find Your Dream Property
                </h1>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Welcome to Estatein, where your dream property awaits in every corner of our beautiful world. Explore
                  our curated selection of properties, each offering a unique story and a chance to redefine your life.
                  With categories to suit every dreamer, your journey
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper section-soft flex-1">
        <div className="container">
          <section className="theme-container py-10 max-sm:space-y-5">
            <div className="relative w-full">
              <Input
                placeholder="Search For A Property"
                className="dark:bg-background ring-ring/10 md:-mt-22 peer h-16 w-full max-w-6xl ring-8 md:mx-auto md:h-20 md:px-9 md:placeholder:text-lg"
              />
              <Button className="absolute inset-y-4 right-4 md:inset-y-4 md:right-28 md:h-12">
                <Search />
                <span className="hidden md:inline-block">Find Property</span>
              </Button>
            </div>

            <div className="bg-ring/10 grid grid-cols-1 gap-5 rounded-lg p-5 md:grid-cols-5">
              <Select>
                <SelectTrigger className="relative w-full pl-10 data-[size=default]:h-12">
                  <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                    <MapPin size={20} />
                  </div>
                  <div className="absolute inset-y-2 start-8">
                    <Separator orientation="vertical" className="data-[orientation=vertical]:h-8" />
                  </div>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="new-york">New York</SelectItem>
                  <SelectItem value="los-angeles">Los Angeles</SelectItem>
                  <SelectItem value="chicago">Chicago</SelectItem>
                  <SelectItem value="houston">Houston</SelectItem>
                  <SelectItem value="miami">Miami</SelectItem>
                  <SelectItem value="san-francisco">San Francisco</SelectItem>
                  <SelectItem value="seattle">Seattle</SelectItem>
                  <SelectItem value="austin">Austin</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="relative w-full pl-10 data-[size=default]:h-12">
                  <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                    <House size={20} />
                  </div>
                  <div className="absolute inset-y-2 start-8">
                    <Separator orientation="vertical" className="data-[orientation=vertical]:h-8" />
                  </div>
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="condo">Condo</SelectItem>
                  <SelectItem value="townhouse">Townhouse</SelectItem>
                  <SelectItem value="land">Land</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="relative w-full pl-10 data-[size=default]:h-12">
                  <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                    <Camera size={20} />
                  </div>
                  <div className="absolute inset-y-2 start-8">
                    <Separator orientation="vertical" className="data-[orientation=vertical]:h-8" />
                  </div>
                  <SelectValue placeholder="Pricing Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-100k">$0 - $100k</SelectItem>
                  <SelectItem value="100k-200k">$100k - $200k</SelectItem>
                  <SelectItem value="200k-300k">$200k - $300k</SelectItem>
                  <SelectItem value="300k-400k">$300k - $400k</SelectItem>
                  <SelectItem value="400k-500k">$400k - $500k</SelectItem>
                  <SelectItem value="500k+">$500k+</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="relative w-full pl-10 data-[size=default]:h-12">
                  <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                    <Box size={20} />
                  </div>
                  <div className="absolute inset-y-2 start-8">
                    <Separator orientation="vertical" className="data-[orientation=vertical]:h-8" />
                  </div>
                  <SelectValue placeholder="Property Size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="extra-large">Extra Large</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className="relative w-full pl-10 data-[size=default]:h-12">
                  <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                    <Calendar size={20} />
                  </div>
                  <div className="absolute inset-y-2 start-8">
                    <Separator orientation="vertical" className="data-[orientation=vertical]:h-8" />
                  </div>
                  <SelectValue placeholder="Build Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2020">2020</SelectItem>
                  <SelectItem value="2019">2019</SelectItem>
                  <SelectItem value="2018">2018</SelectItem>
                  <SelectItem value="2017">2017</SelectItem>
                  <SelectItem value="2016">2016</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper section-soft mt-10 flex-1 md:mt-20">
        <div className="container space-y-16">
          <section className="theme-container">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>
                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Discover a World of Possibilities
                </h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the
                  perfect property that resonates with your vision of home
                </p>
              </div>
            </div>

            <Carousel setApi={setApi} className="mb-8 mt-10">
              <CarouselContent>
                {properties.map((item) => (
                  <CarouselItem key={item.id} className="md:basis-1/3">
                    <Card>
                      <div className="border-border mx-6 rounded-xl border md:rounded-2xl">
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          width={383}
                          height={280}
                          className="size-full object-cover"
                        />
                      </div>

                      <CardContent>
                        <Badge variant="outline" className="rounded-full px-3 py-1.5 text-sm">
                          {item.badge}
                        </Badge>
                      </CardContent>

                      <CardHeader>
                        <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                        <CardDescription className="text-sm font-medium">
                          {item.description}
                          <button className={cn(buttonVariants({ size: "lg", variant: "link" }), "h-auto px-0")}>
                            Read More
                          </button>
                        </CardDescription>
                      </CardHeader>

                      <CardFooter className="flex items-center justify-between">
                        <div className="flex flex-col items-start">
                          <span className="text-muted-foreground text-sm font-medium">Price:</span>
                          <span className="text-lg font-semibold">{item.price}</span>
                        </div>
                        <Button size="lg" className="text-sm font-medium">
                          View Property Details
                        </Button>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="border-border flex items-center justify-between border-t py-4">
              <div className="hidden items-center gap-2 text-sm font-medium md:flex">
                <p className="text-foreground">{current}</p>
                <span>of</span>
                <p>{count}</p>
              </div>

              <div className="flex gap-2 max-sm:w-full max-sm:justify-between">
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

      <div className="container-wrapper section-soft mt-10 flex-1 md:mt-20">
        <div className="container space-y-28">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h1 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Let's Make it Happen</h1>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Ready to take the first step toward your dream property? Fill out the form below, and our real estate
                  wizards will work their magic to find your perfect match. Don't wait; let's embark on this exciting
                  journey together.
                </p>
              </div>
            </div>

            <Card className="py-0">
              <CardContent className="px-0">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center gap-4 p-10">
                    <div className="flex w-full flex-1 flex-col gap-4 md:flex-row">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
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
                          <FormItem className="gap-4 md:w-1/3">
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
                          <FormItem className="gap-4 md:w-1/3">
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
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="Enter Phone Number" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="flex w-full flex-1 flex-col gap-4 md:flex-row">
                      <FormField
                        control={form.control}
                        name="preferredLocation"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>Preferred Location</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="w-full data-[size=default]:h-12">
                                    <SelectValue placeholder="Select Location" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="location1">Location 1</SelectItem>
                                  <SelectItem value="location2">Location 2</SelectItem>
                                  <SelectItem value="location3">Location 3</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="propertyType"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>Property Type</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="w-full data-[size=default]:h-12">
                                    <SelectValue placeholder="Select Property Type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="apartment">Apartment</SelectItem>
                                  <SelectItem value="house">House</SelectItem>
                                  <SelectItem value="land">Land</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="noOfBathrooms"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>No. of Bathrooms</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="w-full data-[size=default]:h-12">
                                    <SelectValue placeholder="Select no. of Bedrooms" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="1">1</SelectItem>
                                  <SelectItem value="2">2</SelectItem>
                                  <SelectItem value="3">3</SelectItem>
                                  <SelectItem value="4">4</SelectItem>
                                  <SelectItem value="5">5</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="noOfBedrooms"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>No. of Bedrooms</FormLabel>
                            <FormControl>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger className="w-full data-[size=default]:h-12">
                                    <SelectValue placeholder="Select no. of Bedrooms" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="1">1</SelectItem>
                                  <SelectItem value="2">2</SelectItem>
                                  <SelectItem value="3">3</SelectItem>
                                  <SelectItem value="4">4</SelectItem>
                                  <SelectItem value="5">5</SelectItem>
                                </SelectContent>
                              </Select>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <div className="flex w-full flex-1 flex-col gap-4 md:flex-row md:justify-between">
                      <FormField
                        control={form.control}
                        name="budget"
                        render={({ field }) => (
                          <FormItem className="w-full gap-4">
                            <FormLabel>Budget</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full data-[size=default]:h-12">
                                  <SelectValue placeholder="Select Budget" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Low Budget</SelectItem>
                                <SelectItem value="medium">Medium Budget</SelectItem>
                                <SelectItem value="high">High Budget</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="preferredContactMethod"
                        render={() => (
                          <FormItem className="w-full gap-4">
                            <FormLabel>Preferred Contact Method</FormLabel>
                            <div className="flex w-full flex-1 flex-col gap-4 md:flex-row">
                              <FormField
                                control={form.control}
                                name="preferredContactMethod.phone"
                                render={({ field }) => (
                                  <FormItem className="w-full">
                                    <FormControl>
                                      <div className="relative">
                                        <Input
                                          type="tel"
                                          placeholder="Enter your Phone Number"
                                          className="peer h-12 w-full pl-9 pr-9"
                                          {...field}
                                        />
                                        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                          <Phone size={16} />
                                        </div>
                                        <div className="absolute inset-y-5 end-4 size-2.5 rounded-full bg-purple-500" />
                                      </div>
                                    </FormControl>
                                  </FormItem>
                                )}
                              />
                              <FormField
                                control={form.control}
                                name="preferredContactMethod.email"
                                render={({ field }) => (
                                  <FormItem className="w-full">
                                    <FormControl>
                                      <div className="relative">
                                        <Input
                                          placeholder="Enter your Email"
                                          className="peer h-12 w-full pl-9 pr-9"
                                          {...field}
                                        />
                                        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-px start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                                          <Mail size={16} />
                                        </div>
                                        <div className="absolute inset-y-5 end-4 size-2.5 rounded-full border-2 border-purple-500" />
                                      </div>
                                    </FormControl>
                                  </FormItem>
                                )}
                              />
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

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
                              <FormLabel className="text-sm font-normal">I agree to the terms and conditions</FormLabel>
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
