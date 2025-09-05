import { FeatureGrid } from "@/components/feature-grid"

import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"

import { Sparkle } from "lucide-react"
import Image from "next/image"

export default function Page() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="container-wrapper bg-radial-[circle_at_left_top] flex-1 from-purple-500/25 to-transparent to-15% py-10 md:min-h-[400px] md:py-24 md:pb-36">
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
                  Elevate Your Real Estate Experience
                </h1>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Welcome to Estatein, where your real estate aspirations meet expert guidance. Explore our
                  comprehensive range of services, each designed to cater to your unique needs and dreams.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
      <FeatureGrid
        className="mx-4 py-0 md:mx-0"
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

      <div className="container-wrapper section-soft mt-10 flex-1 md:mt-20">
        <div className="container">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Unlock Property Value
                </h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Selling your property should be a rewarding experience, and at Estatein, we make sure it is. Our
                  Property Selling Service is designed to maximize the value of your property, ensuring you get the best
                  deal possible. Explore the categories below to see how we can help you at every step of your selling
                  journey
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Valuation Mastery</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Discover the true worth of your property with our expert valuation services.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Strategic Marketing</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Selling a property requires more than just a listing; it demands a strategic marketing.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Negotiation Wizardry</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Negotiating the best deal is an art, and our negotiation experts are masters of it.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Closing Success</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    A successful sale is not complete until the closing. We guide you through the intricate closing
                    process.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="relative isolate md:col-span-2">
                <picture className="absolute inset-0">
                  <source
                    media="(min-width: 768px)"
                    srcSet="/bg-card-unlock-services-laptop.png"
                    width={845}
                    height={232}
                    className="size-full"
                  />
                  <img
                    src="/bg-card-unlock-services-mobile.png"
                    alt=""
                    width={357}
                    height={281}
                    className="size-full"
                  />
                </picture>

                <CardHeader className="flex items-center justify-between">
                  <CardTitle>Unlock the Value of Your Property Today</CardTitle>

                  <Button variant="outline">Learn More</Button>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Ready to unlock the true value of your property? Explore our Property Selling Service categories and
                    let us help you achieve the best deal possible for your valuable asset.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper section-soft mt-10 flex-1 md:mt-20">
        <div className="container">
          <section className="theme-container flex flex-col gap-10">
            <div className="flex flex-col justify-center">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Effortless Property Management
                </h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Owning a property should be a pleasure, not a hassle. Estatein's Property Management Service takes the
                  stress out of property ownership, offering comprehensive solutions tailored to your needs. Explore the
                  categories below to see how we can make property management effortless for you
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Tenant Harmony</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Maintenance Ease</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Financial Peace of Mind</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Managing property finances can be complex. Our financial experts take care of rent collection
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Legal Guardian</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Stay compliant with property laws and regulations effortlessly. process.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="relative isolate md:col-span-2">
                <picture className="absolute inset-0">
                  <source
                    media="(min-width: 768px)"
                    srcSet="/bg-card-unlock-services-laptop.png"
                    width={845}
                    height={232}
                    className="size-full"
                  />
                  <img
                    src="/bg-card-unlock-services-mobile.png"
                    alt=""
                    width={357}
                    height={281}
                    className="size-full"
                  />
                </picture>

                <CardHeader className="flex items-center justify-between">
                  <CardTitle>Experience Effortless Property Management</CardTitle>

                  <Button variant="outline">Learn More</Button>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Ready to experience hassle-free property management? Explore our Property Management Service
                    categories and let us handle the complexities while you enjoy the benefits of property ownership.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </section>
        </div>
      </div>

      <div className="container-wrapper section-soft mt-10 flex-1 md:mt-20">
        <div className="container">
          <section className="theme-container flex flex-col gap-10 md:flex-row">
            <div className="flex flex-col justify-center gap-10">
              <div className="relative flex flex-col gap-6">
                <div className="absolute inset-x-0 -top-6 flex items-center gap-2">
                  <Sparkle fill="currentColor" size={20} className="text-muted-foreground/50" />
                  <Sparkle fill="currentColor" size={16} className="text-muted-foreground/30" />
                  <Sparkle fill="currentColor" size={12} className="text-muted-foreground/15" />
                </div>

                <h2 className="text-foreground text-pretty text-2xl font-semibold md:text-4xl">
                  Smart Investments, Informed Decisions
                </h2>
                <p className="text-muted-foreground max-w-prose text-pretty text-sm md:text-base">
                  Building a real estate portfolio requires a strategic approach. Estatein's Investment Advisory Service
                  empowers you to make smart investments and informed decisions.
                </p>
              </div>

              <Card className="relative isolate">
                <picture className="absolute inset-0">
                  <source
                    media="(min-width: 768px)"
                    srcSet="/bg-card-unlock-services-laptop.png"
                    width={845}
                    height={232}
                    className="size-full"
                  />
                  <img
                    src="/bg-card-unlock-services-mobile.png"
                    alt=""
                    width={357}
                    height={281}
                    className="size-full"
                  />
                </picture>

                <CardHeader className="flex items-center justify-between">
                  <CardTitle>Unlock Your Investment Potential</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Ready to unlock the true value of your property? Explore our Property Selling Service categories and
                    let us help you achieve the best deal possible for your valuable asset.
                  </CardDescription>
                </CardContent>

                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <div className="bg-ring/10 grid grid-cols-1 gap-2.5 rounded-xl p-2.5 md:grid-cols-2">
              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Market Insight</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real
                    estate market conditions
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>ROI Assessment</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Make investment decisions with confidence. Our ROI Assessment services evaluate the potential
                    returns on your investments
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Customized Strategies</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Every investor is unique, and so are their goals. We develop Customized Investment Strategies
                    tailored to your specific needs.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Image
                    src="/signal-high-icon.png"
                    alt="Valuation Mastery"
                    width={48}
                    height={48}
                    className="size-8 md:size-12"
                  />
                  <CardTitle>Diversification Mastery</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Diversify your real estate portfolio effectively. Our experts guide you in spreading your
                    investments across various property types and locations
                  </CardDescription>
                </CardContent>
              </Card>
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
