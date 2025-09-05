import { FeatureCard } from "@/components/feature-card"

import { Card, CardContent } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import * as React from "react"

function FeatureGrid({
  items,
  className,
  ...props
}: React.ComponentProps<typeof Card> & { items: { iconSrc: string; title: string }[] }) {
  return (
    <Card className={cn("ring-ring/10 ring-8 md:rounded-none md:border-none", className)} {...props}>
      <CardContent className="p-2.5! grid grid-cols-2 gap-2.5 md:grid-cols-4">
        {items.map((feature, index) => (
          <FeatureCard key={index} iconSrc={feature.iconSrc} title={feature.title} />
        ))}
      </CardContent>
    </Card>
  )
}

export { FeatureGrid }
