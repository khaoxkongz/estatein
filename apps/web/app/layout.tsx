import { Urbanist } from "next/font/google"

import { Banner } from "@/components/banner"
import { Providers } from "@/components/providers"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

import "@workspace/ui/globals.css"
import { cn } from "@workspace/ui/lib/utils"
import { SecondFooter } from "@/components/second-footer"

const fontUrbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "text-foreground group/body font-urbanist overscroll-none antialiased [--footer-height:calc(var(--spacing)*14)] [--header-height:calc(var(--spacing)*14)] xl:[--footer-height:calc(var(--spacing)*24)]",
          fontUrbanist.variable
        )}
      >
        <Providers>
          <div className="bg-background relative z-10 flex min-h-svh flex-col">
            <Banner />
            <SiteHeader />
            <main className="flex flex-1 flex-col">{children}</main>
            <SiteFooter />
            <SecondFooter />
          </div>
        </Providers>
      </body>
    </html>
  )
}
