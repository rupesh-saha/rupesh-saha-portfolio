import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', ...props }, ref) => {
    return (
      <button
        className={cn(
          "neo-button px-6 py-3 inline-flex items-center justify-center gap-2",
          {
            'bg-primary-teal text-white': variant === 'primary',
            'bg-secondary-teal text-white': variant === 'secondary',
            'bg-accent-mint text-black': variant === 'accent',
            'bg-paper text-black': variant === 'outline',
            'neo-border-0 shadow-none hover:shadow-none hover:translate-x-0 hover:translate-y-0 bg-transparent text-black': variant === 'ghost'
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
