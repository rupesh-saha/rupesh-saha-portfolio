import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "neo-card bg-paper p-6",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const BentoCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { colSpan?: number, rowSpan?: number, colorClass?: string }
>(({ className, colSpan = 1, rowSpan = 1, colorClass = "bg-paper", ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "neo-card p-6 flex flex-col justify-between",
      colorClass,
      {
        'md:col-span-1': colSpan === 1,
        'md:col-span-2': colSpan === 2,
        'md:col-span-3': colSpan === 3,
        'md:row-span-1': rowSpan === 1,
        'md:row-span-2': rowSpan === 2,
      },
      className
    )}
    {...props}
  />
))
BentoCard.displayName = "BentoCard"

export { Card, BentoCard }
