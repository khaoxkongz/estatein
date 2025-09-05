import { Button } from "@workspace/ui/components/button"
import { Card, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { MoveUpRight } from "lucide-react"
import Image from "next/image"
import * as React from "react"

function FeatureCard({
  iconSrc,
  title,
  iconAlt,
  className,
  ...props
}: React.ComponentProps<typeof Card> & { iconSrc: string; title: string; iconAlt?: string }) {
  return (
    <Card className={cn("dark:bg-input/30 group relative isolate flex flex-col items-center", className)} {...props}>
      <Button
        size="icon"
        variant="ghost"
        className={cn(
          "absolute right-2 top-2",
          "text-muted-foreground rounded-full",
          "group-hover:text-foreground transition-all duration-150 group-hover:-translate-y-1 group-hover:translate-x-1"
        )}
      >
        <MoveUpRight />
      </Button>
      <div className="relative h-[48px] w-[48px] md:h-[60px] md:w-[60px] lg:h-[82px] lg:w-[82px]">
        <Image src={iconSrc} width={82} height={82} alt={iconAlt || title} />
      </div>
      <CardHeader className="w-full text-center">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
      </CardHeader>
    </Card>
  )
}

export { FeatureCard }
