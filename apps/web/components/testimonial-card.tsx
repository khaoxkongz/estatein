import { Avatar, AvatarFallback, AvatarImage } from "@workspace/ui/components/avatar"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { cn } from "@workspace/ui/lib/utils"

import { Star } from "lucide-react"

function StarRating({ rating }: { rating: number }) {
  return (
    <>
      {Array.from({ length: 5 }, (_, index) => (
        <Button key={index} size="lg" variant="outline" className="size-8 rounded-full">
          <Star fill={index < rating ? "currentColor" : "none"} className="size-5 text-yellow-500" />
        </Button>
      ))}
    </>
  )
}

function TestimonialCard({
  title,
  content,
  rating,
  author,
  className,
  ...props
}: React.ComponentProps<typeof Card> & {
  id: string
  title: string
  content: string
  rating: number
  author: {
    name: string
    location: string
    avatarSrc?: string
    avatarFallback: string
  }
}) {
  return (
    <Card className={cn(className)} {...props}>
      <CardHeader className="flex items-center gap-2">
        <StarRating rating={rating} />
      </CardHeader>

      <CardContent>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
        <CardDescription className="text-sm font-medium">{content}</CardDescription>
      </CardContent>

      <CardFooter className="flex items-center gap-4">
        <Avatar className="size-12">
          <AvatarImage src={author.avatarSrc} />
          <AvatarFallback>{author.avatarFallback}</AvatarFallback>
        </Avatar>

        <div>
          <p>{author.name}</p>
          <p>{author.location}</p>
        </div>
      </CardFooter>
    </Card>
  )
}

export { TestimonialCard }
