import { Input } from "@workspace/ui/components/input"
import { cn } from "@workspace/ui/lib/utils"

import { MailPlus, Send } from "lucide-react"
import Image from "next/image"

function SiteFooter() {
  return (
    <div className="container-wrapper section-soft flex-1">
      <div className="container z-30 overflow-hidden">
        <footer className="theme-container flex flex-col gap-12 py-12 md:flex-row">
          <div className="flex flex-col items-start gap-8">
            <div className="flex items-center gap-2">
              <Image src="/Symbol.svg" alt="Logo" width={28} height={28} />
              <p>Estatein</p>
            </div>

            <div className="relative w-full">
              <Input className="peer h-12 w-full pl-9 pr-9" placeholder="Enter Your Email" type="email" />
              <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
                <MailPlus size={20} />
              </div>
              <button
                className="text-muted-foreground/80 hover:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-md outline-none transition-[color,box-shadow] focus:z-10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
                aria-label="Submit search"
                type="submit"
              >
                <Send size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 gap-y-4 md:ml-auto md:grid-cols-5">
            <ul
              className={cn(
                "space-y-2 text-sm *:first:mb-4 md:text-base",
                "border-muted-foreground/50 max-sm:border-b max-sm:border-r max-sm:pb-4 max-sm:pr-4"
              )}
            >
              <li className="text-muted-foreground text-base md:text-lg">Home</li>
              <li>Hero Section</li>
              <li>Features</li>
              <li>Properties</li>
              <li>Testimonials</li>
              <li>FAQ's</li>
            </ul>

            <ul
              className={cn(
                "space-y-2 text-sm *:first:mb-4 md:text-base",
                "border-muted-foreground/50 max-sm:border-b max-sm:pb-4"
              )}
            >
              <li className="text-muted-foreground text-base md:text-lg">About Us</li>
              <li>Our Story</li>
              <li>Our Works</li>
              <li>How It Works</li>
              <li>Our Team</li>
              <li>Our Clients</li>
            </ul>

            <ul
              className={cn(
                "space-y-2 text-sm *:first:mb-4 md:text-base",
                "border-muted-foreground/50 max-sm:border-b max-sm:border-r max-sm:pb-4 max-sm:pr-4"
              )}
            >
              <li className="text-muted-foreground text-base md:text-lg">Properties</li>
              <li>Contact Form</li>
              <li>Our Offices</li>
            </ul>

            <ul
              className={cn(
                "space-y-2 text-sm *:first:mb-4 md:text-base",
                "border-muted-foreground/50 max-sm:border-b max-sm:pb-4"
              )}
            >
              <li className="text-muted-foreground text-base md:text-lg">Services</li>
              <li>Valuation Mastery</li>
              <li>Strategic Marketing</li>
              <li>Negotiation Wizardry</li>
              <li>Closing Success</li>
              <li>Property Management</li>
            </ul>

            <ul
              className={cn(
                "space-y-2 text-sm *:first:mb-4 md:text-base",
                "border-muted-foreground/50 max-sm:border-b max-sm:border-r max-sm:pb-4 max-sm:pr-4"
              )}
            >
              <li className="text-muted-foreground text-base md:text-lg">Contact Us</li>
              <li>Features</li>
              <li>Features</li>
            </ul>
          </div>
        </footer>
      </div>
    </div>
  )
}

export { SiteFooter }
