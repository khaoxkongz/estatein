import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

function FaqCard({
  title,
  description,
  className,
  ...props
}: React.ComponentProps<typeof Card> & {
  id: string
  title: string
  description: string
}) {
  return (
    <Card className={cn("min-h-[242px] w-full md:min-h-[282px]", className)} {...props}>
      <CardHeader className="min-h-[62px] w-full md:min-h-[70px]">
        <CardTitle className="max-w-prose text-pretty text-lg md:text-xl/relaxed">{title}</CardTitle>
      </CardHeader>

      <CardContent>
        <CardDescription className="text-muted-foreground text-sm md:text-base">{description}</CardDescription>
      </CardContent>

      <CardFooter className="mt-auto">
        <Button size="lg" variant="outline" className="w-full md:w-auto">
          Read More
        </Button>
      </CardFooter>
    </Card>
  )
}

export { FaqCard }
