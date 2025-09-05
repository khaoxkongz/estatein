import { Card, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import * as React from "react"

function StatsCard({
  value,
  label,
  className,
  ...props
}: React.ComponentProps<typeof Card> & { value: string; label: string }) {
  return (
    <Card className={cn(className)} {...props}>
      <CardHeader className="gap-0.5 p-4 text-center">
        <CardTitle className="text-foreground text-xl md:text-4xl">{value}</CardTitle>
        <CardDescription className="text-muted-foreground text-sm md:text-base">{label}</CardDescription>
      </CardHeader>
    </Card>
  )
}

export { StatsCard }
