import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { X } from "lucide-react"
import Image from "next/image"
import * as React from "react"

function Banner({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className={cn("h-(--header-height) relative w-full text-center", className)} {...props}>
      <picture className="absolute inset-0">
        <source media="(min-width:1024px)" srcSet="/banner-desktop.png" />
        <source media="(min-width:640px)" srcSet="/banner-laptop.png" />
        <Image
          src="/banner-mobile.png"
          alt="Banner background"
          fill
          priority
          className="object-cover opacity-40"
          sizes="100vw"
        />
      </picture>

      <div className="relative flex h-full w-full items-center px-4 text-center">
        <div className="flex h-full w-full items-center justify-center gap-x-1.5">
          <p className="text-xs font-medium">
            <span>✨</span>Discover Your Dream Property with Estatein
          </p>
          <Button size="sm" variant="link" className="h-auto p-0 text-xs font-medium">
            Learn more
          </Button>
        </div>

        <Button size="icon" variant="ghost" className="bg-accent/50 text-foreground ml-auto rounded-full">
          <X />
        </Button>
      </div>
    </div>
  )
}

export { Banner }
