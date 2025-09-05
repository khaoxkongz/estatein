"use client"

import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import Link, { LinkProps } from "next/link"
import { usePathname } from "next/navigation"

function MainContent({ children, className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul className={cn("flex gap-4", className)} {...props}>
      {children}
    </ul>
  )
}

function MainLink({
  href,
  children,
  className,
  size = "default",
  variant = "outline",
}: LinkProps & {
  children: React.ReactNode
  className?: string
  size?: "sm" | "lg" | "default"
  variant?: "ghost" | "outline"
}) {
  return (
    <Link href={href} className={cn(buttonVariants({ size, variant }), className)}>
      {children}
    </Link>
  )
}

function MainItem({ href, children }: LinkProps & { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <li>
      <MainLink href={href} variant={pathname === href ? "outline" : "ghost"}>
        {children}
      </MainLink>
    </li>
  )
}

function MainNav({
  items,
  children,
  className,
  ...props
}: React.ComponentProps<"nav"> & {
  items: { href: string; label: string }[]
}) {
  return (
    <nav className={cn("items-center gap-0.5", className)} {...props}>
      <MainContent>
        <MainItem href="/">Home</MainItem>
        {items.map((item) => (
          <MainItem key={item.href} href={item.href}>
            {item.label}
          </MainItem>
        ))}
      </MainContent>
    </nav>
  )
}

export { MainContent, MainLink, MainItem, MainNav }
