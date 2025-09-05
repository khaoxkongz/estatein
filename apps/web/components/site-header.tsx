import { MainLink, MainNav } from "@/components/main-nav"
import { MobileNav } from "@/components/mobile-nav"
import { ModeSwitcher } from "@/components/mode-switcher"

import { Separator } from "@workspace/ui/components/separator"

import Image from "next/image"
import Link from "next/link"

function SiteHeader() {
  return (
    <header className="sticky inset-x-0 top-0 z-50">
      <div className="text-foreground border-border bg-background border-y">
        <div className="**:data-[slot=separator]:!h-4 flex h-full w-full items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/Symbol.svg" alt="Logo" width={28} height={28} />
            <p>Estatein</p>
          </Link>

          <MainNav
            items={[
              { href: "/about", label: "About Us" },
              { href: "/properties", label: "Properties" },
              { href: "/services", label: "Services" },
            ]}
            className="hidden md:flex md:flex-1 md:justify-center"
          />

          <MobileNav
            items={[
              { href: "/about", label: "About Us" },
              { href: "/properties", label: "Properties" },
              { href: "/services", label: "Services" },
            ]}
            className="md:hidden"
          />

          <div className="hidden w-fit items-center gap-2 md:flex">
            <ModeSwitcher />
            <Separator orientation="vertical" />
            <MainLink href="/contact" variant="outline">
              Contact Us
            </MainLink>
          </div>
        </div>
      </div>
    </header>
  )
}

export { SiteHeader }
