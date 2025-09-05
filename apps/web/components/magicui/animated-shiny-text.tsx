import { cn } from "@workspace/ui/lib/utils"

import * as React from "react"

function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
  ...props
}: React.ComponentPropsWithoutRef<"span"> & {
  shimmerWidth?: number
}) {
  return (
    <span
      style={
        {
          "--shiny-width": `${shimmerWidth}px`,
        } as React.CSSProperties
      }
      className={cn(
        "max-w-md text-neutral-600/70 dark:text-neutral-400/70",

        // Shine effect
        "animate-shiny-text bg-clip-text bg-no-repeat [background-position:0_0] [background-size:var(--shiny-width)_100%] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite]",

        // Shine gradient
        "bg-gradient-to-r from-transparent via-black/80 via-50% to-transparent dark:via-white/80",

        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}

export { AnimatedShinyText }
