import { cn } from "@workspace/ui/lib/utils"
import Image from "next/image"
import * as React from "react"

export function HeroCard({ className, ...props }: React.ComponentProps<"picture">) {
  return (
    <picture
      className={cn(
        "relative min-h-full rounded-xl border max-sm:h-[358px] md:w-1/2 md:rounded-none md:border-none",
        className
      )}
      {...props}
    >
      <picture className="absolute inset-0">
        <source media="(min-width:640px)" srcSet="/bg-hero-overlay-laptop.png" width={855} height={771} />
        <Image
          src="/bg-hero-overlay-mobile.png"
          alt="Banner background"
          width={358}
          height={302}
          className="size-full object-cover object-center"
        />
      </picture>

      <source media="(min-width:640px)" srcSet="/bg-hero-building-laptop.png" width={855} height={771} />
      <Image
        src="/bg-hero-building-mobile.png"
        alt="Banner background"
        width={358}
        height={302}
        className="size-full object-cover object-center"
      />
    </picture>
  )
}
