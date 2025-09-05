"use client"

import { FeatureGrid } from "@/components/feature-grid"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@workspace/ui/components/select"
import { Textarea } from "@workspace/ui/components/textarea"

import { zodResolver } from "@hookform/resolvers/zod"
import { Mail, Map, Sparkle } from "lucide-react"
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
  inquiry: z.string(),
  howDidYouHearAboutUs: z.string().min(2, {
    message: "How did you hear about us must be at least 2 characters.",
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
      inquiry: "",
      howDidYouHearAboutUs: "",
      message: "",
      agreeToTerms: false,
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // Do something with the form values.
    // ✅ This will be type-safe and validated.
    console.log(values)
  }

  return (
    <div className="flex flex-1 flex-col">
      <div className="container-wrapper section-soft bg-radial-[circle_at_left_top] flex-1 from-purple-500/25 to-transparent to-15% py-10 md:max-h-[400px] md:py-24 md:pb-36">
        <div className="container">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h1 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Get in Touch with Estatein
                </h1>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Welcome to Estatein's Contact Us page. We're here to assist you with any inquiries, requests, or
                  feedback you may have. Whether you're looking to buy or sell a property, explore investment
                  opportunities, or simply want to connect, we're just a message away. Reach out to us, and let's start
                  a conversation.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <FeatureGrid
        className="mx-4 rounded-none border-none py-0 ring-0 md:mx-0"
        items={[
          {
            iconSrc: "/icon-store-circle.png",
            title: "info@estatein.com",
          },
          {
            iconSrc: "/icon-camera-circle.png",
            title: "+1 (123) 456-7890",
          },
          {
            iconSrc: "/icon-property-circle.png",
            title: "Main Headquarters",
          },
          {
            iconSrc: "/icon-sun-circle.png",
            title: "Instagram  LinkIn  Facebook",
          },
        ]}
      />

      <div className="container-wrapper section-soft mt-10 md:mt-20">
        <div className="container">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">Let's Connect</h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  We're excited to connect with you and learn more about your real estate goals. Use the form below to
                  get in touch with Estatein. Whether you're a prospective client, partner, or simply curious about our
                  services, we're here to answer your questions and provide the assistance you need.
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
                    </div>

                    <div className="flex w-full flex-1 flex-col gap-4 md:flex-row">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter Phone Number" className="h-12" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="inquiry"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>Inquiry Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full data-[size=default]:h-12">
                                  <SelectValue placeholder="Select Inquiry Type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="general">General Inquiry</SelectItem>
                                <SelectItem value="billing">Billing Inquiry</SelectItem>
                                <SelectItem value="technical">Technical Support</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="howDidYouHearAboutUs"
                        render={({ field }) => (
                          <FormItem className="gap-4 md:w-1/3">
                            <FormLabel>How Did You Hear About Us?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="w-full data-[size=default]:h-12">
                                  <SelectValue placeholder="Select" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="friend">Friend</SelectItem>
                                <SelectItem value="search">Search Engine</SelectItem>
                                <SelectItem value="advertisement">Advertisement</SelectItem>
                                <SelectItem value="social-media">Social Media</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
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

      <div className="container-wrapper section-soft mt-10 md:mt-20">
        <div className="container">
          <section className="theme-container flex flex-col justify-center gap-10">
            <div className="relative flex flex-col gap-6">
              <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
              </div>

              <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                Discover Our Office Locations
              </h2>
              <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                Estatein is here to serve you across multiple locations. Whether you're looking to meet our team,
                discuss real estate opportunities, or simply drop by for a chat, we have offices conveniently located to
                serve your needs. Explore the categories below to find the Estatein office nearest to you
              </p>
            </div>

            <div className="bg-card flex w-fit items-center gap-4 rounded-xl p-2.5">
              <Button className="h-12">All</Button>
              <Button variant="outline" className="h-12">
                Regional
              </Button>
              <Button variant="outline" className="h-12">
                International
              </Button>
            </div>

            <div className="flex flex-col items-center gap-4 md:flex-row">
              <Card className="md:w-1/2">
                <CardHeader>
                  <span className="text-xs">Regional Offices</span>
                  <CardTitle>456 Urban Avenue, Downtown District, Metropolis</CardTitle>
                  <CardDescription className="min-h-16">
                    Estatein's presence extends to multiple regions, each with its own dynamic real estate landscape.
                    Discover our regional offices, staffed by local experts who understand the nuances of their
                    respective markets.
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-wrap gap-1.5">
                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Mail size={16} />
                    <span>info@estatein.com</span>
                  </Badge>

                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Mail size={16} />
                    <span>+1 (123) 456-7890</span>
                  </Badge>

                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Map size={16} />
                    <span>Metropolis</span>
                  </Badge>
                </CardContent>

                <CardFooter className="mt-auto flex items-center justify-between">
                  <Button className="w-full">Get Direction</Button>
                </CardFooter>
              </Card>

              <Card className="md:w-1/2">
                <CardHeader>
                  <span className="text-xs">Main Headquarters</span>
                  <CardTitle>123 Estatein Plaza, City Center, Metropolis</CardTitle>
                  <CardDescription className="min-h-16">
                    Our main headquarters serve as the heart of Estatein. Located in the bustling city center, this is
                    where our core team of experts operates, driving the excellence and innovation that define us.
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex flex-wrap gap-1.5">
                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Mail size={16} />
                    <span>info@estatein.com</span>
                  </Badge>

                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Mail size={16} />
                    <span>+1 (123) 456-7890</span>
                  </Badge>

                  <Badge
                    variant="outline"
                    className="h-12 rounded-full px-3.5 py-1.5 text-sm font-medium [&>svg]:size-4"
                  >
                    <Map size={16} />
                    <span>Metropolis</span>
                  </Badge>
                </CardContent>

                <CardFooter className="mt-auto flex items-center justify-between">
                  <Button className="w-full">Get Direction</Button>
                </CardFooter>
              </Card>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper section-soft mt-10 md:mt-20">
        <div className="container overflow-hidden">
          <section className="theme-container bg-card relative isolate flex flex-wrap justify-center gap-4 rounded-xl border p-4 md:p-14">
            <picture className="absolute inset-0 -z-10">
              <source
                srcSet="/images/contact/laptop/bg-card-gallery-contact.png"
                type="image/png"
                width={1279}
                height={763}
              />
              <img
                src="/images/contact/mobile/bg-card-gallery-contact.png"
                alt="Office 1"
                width={357}
                height={566}
                className="size-full object-contain"
              />
            </picture>

            <div className="flex items-center gap-4">
              <picture className="w-1/2">
                <source srcSet="/images/contact/laptop/office-1.png" type="image/png" width={595.5} height={191.5} />
                <img src="/images/contact/mobile/office-1.png" alt="Office 1" className="size-full" />
              </picture>

              <picture className="w-1/2">
                <source srcSet="/images/contact/laptop/office-3.png" type="image/png" width={595.5} height={191.5} />
                <img src="/images/contact/mobile/office-3.png" alt="Office 3" className="size-full" />
              </picture>
            </div>

            <div className="flex items-center gap-4">
              <picture className="w-1/2">
                <source srcSet="/images/contact/laptop/office-2.png" type="image/png" width={595.5} height={191.5} />
                <img src="/images/contact/mobile/office-2.png" alt="Office 2" className="size-full" />
              </picture>

              <picture className="w-1/4">
                <source srcSet="/images/contact/laptop/office-4.png" type="image/png" width={274.5} height={191.5} />
                <img src="/images/contact/mobile/office-4.png" alt="Office 4" className="size-full" />
              </picture>

              <picture className="w-1/4">
                <source srcSet="/images/contact/laptop/office-5.png" type="image/png" width={274.5} height={191.5} />
                <img src="/images/contact/mobile/office-5.png" alt="Office 5" className="size-full" />
              </picture>
            </div>

            <div className="grid size-full grid-cols-2 gap-4">
              <div className="relative col-span-1 my-auto flex flex-col gap-6 max-sm:col-span-2">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Explore Estatein's World
                </h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Step inside the world of Estatein, where professionalism meets warmth, and expertise meets passion.
                  Our gallery offers a glimpse into our team and workspaces, inviting you to get to know us better.
                </p>
              </div>

              <picture className="size-full max-sm:col-span-2">
                <source srcSet="/images/contact/laptop/office-6.png" type="image/png" width={595.5} height={191.5} />
                <img src="/images/contact/mobile/office-6.png" alt="Office 6" className="size-full" />
              </picture>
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
