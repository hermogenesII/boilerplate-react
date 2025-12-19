import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Input component - Mobile-first, accessible form input
 * Includes proper touch target sizing and responsive design
 */
export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

/**
 * Input component for forms
 * Mobile-first: Ensures proper sizing and touch interaction on mobile devices
 * 
 * @example
 * <Input type="email" placeholder="Enter your email" />
 * <Input type="password" className="mt-4" />
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          // Mobile-first: Base styles optimized for mobile
          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          // Responsive: Can be enhanced for larger screens if needed
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }

