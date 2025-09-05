import { StatsCard } from "@/components/stats-card"

import { cn } from "@workspace/ui/lib/utils"

export function StatsGrid({
  items,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  items: { value: string; label: string }[]
}) {
  return (
    <div className={cn("mt-6 grid grid-cols-2 gap-3 md:mt-[60px] md:grid-cols-3 md:gap-5", className)} {...props}>
      {items.map((item, index) => (
        <StatsCard
          key={item.label}
          value={item.value}
          label={item.label}
          className={cn("", index === 2 ? "col-span-2 md:col-span-1" : "")}
        />
      ))}
    </div>
  )
}
