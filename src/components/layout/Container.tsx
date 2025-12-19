import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

/**
 * Container Component
 * Reusable responsive container with consistent padding and max-width
 * Mobile-first: Base padding for mobile, increases on larger screens
 */
interface ContainerProps {
  children: ReactNode
  className?: string
  /**
   * Maximum width variant
   * - full: Full width (no max-width)
   * - sm: Small max-width (640px)
   * - md: Medium max-width (768px)
   * - lg: Large max-width (1024px)
   * - xl: Extra large max-width (1280px)
   * - 2xl: 2X large max-width (1536px)
   */
  maxWidth?: "full" | "sm" | "md" | "lg" | "xl" | "2xl"
}

const maxWidthClasses = {
  full: "max-w-full",
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
}

/**
 * Responsive container component
 * 
 * @example
 * <Container maxWidth="xl">
 *   <h1>Content</h1>
 * </Container>
 */
export function Container({ children, className, maxWidth = "xl" }: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        // Mobile-first: Base padding for mobile
        "px-4",
        // Responsive padding: Increases on larger screens
        "sm:px-6",
        "lg:px-8",
        maxWidthClasses[maxWidth],
        className
      )}
    >
      {children}
    </div>
  )
}

