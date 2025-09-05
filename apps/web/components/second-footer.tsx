import { Button } from "@workspace/ui/components/button"
import { Facebook, Linkedin, Twitter, Youtube } from "lucide-react"

function SecondFooter() {
  return (
    <div className="bg-secondary flex flex-col items-center justify-between gap-5 px-4 py-5 md:flex-row-reverse md:items-end">
      <div className="flex items-center gap-2">
        <Button variant="outline" className="rounded-full">
          <Facebook />
        </Button>
        <Button variant="outline" className="rounded-full">
          <Linkedin />
        </Button>
        <Button variant="outline" className="rounded-full">
          <Twitter />
        </Button>
        <Button variant="outline" className="rounded-full">
          <Youtube />
        </Button>
      </div>

      <div className="flex flex-col gap-2.5 text-center md:flex-row">
        <p>@2023 Estatein. All Rights Reserved.</p>
        <p>Terms & Conditions</p>
      </div>
    </div>
  )
}

export { SecondFooter }
