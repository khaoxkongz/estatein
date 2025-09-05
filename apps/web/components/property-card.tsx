import { Badge } from "@workspace/ui/components/badge"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { LucideProps } from "lucide-react"

function PropertyCard({
  title,
  description,
  price,
  imageSrc,
  imageAlt,
  features,
  className,
  ...props
}: React.ComponentProps<typeof Card> & {
  id: string
  title: string
  description: string
  price: string
  imageSrc: string
  imageAlt: string
  features: {
    icon: React.ForwardRefExoticComponent<Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>>
    label: string
  }[]
}) {
  return (
    <Card className={cn(className)} {...props}>
      <div className="border-border mx-6 rounded-xl border md:rounded-2xl">
        <img src={imageSrc} alt={imageAlt} width={353} height={250} className="size-full object-cover" />
      </div>

      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <CardDescription className="text-sm font-medium">
          {description}
          <button className={cn(buttonVariants({ size: "lg", variant: "link" }), "h-auto px-0")}>Read More</button>
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap gap-1.5">
        {features.map((feature, index) => (
          <Badge key={index} variant="outline" className="h-8 rounded-full px-3.5 py-1.5 text-sm font-medium">
            <feature.icon height={20} width={20} className="size-5" />
            <span>{feature.label}</span>
          </Badge>
        ))}
      </CardContent>

      <CardFooter className="flex items-center justify-between">
        <div className="flex flex-col items-start">
          <span className="text-muted-foreground text-sm font-medium">Price:</span>
          <span className="text-lg font-semibold">{price}</span>
        </div>
        <Button size="lg" className="text-sm font-medium">
          View Property Details
        </Button>
      </CardFooter>
    </Card>
  )
}

export { PropertyCard }
