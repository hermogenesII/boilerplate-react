import { Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * LoadingSpinner Component
 * 
 * Reusable loading spinner component with customizable size and styling.
 * Mobile-first responsive design.
 * 
 * @example
 * <LoadingSpinner />
 * <LoadingSpinner size="lg" />
 * <LoadingSpinner className="text-primary" />
 */
interface LoadingSpinnerProps {
  /**
   * Size of the spinner (default: "md")
   */
  size?: "sm" | "md" | "lg"
  /**
   * Custom className
   */
  className?: string
  /**
   * Show text below spinner
   */
  text?: string
  /**
   * Full screen overlay
   */
  fullScreen?: boolean
}

export function LoadingSpinner({
  size = "md",
  className,
  text,
  fullScreen = false,
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  }

  const spinner = (
    <div className={cn("flex flex-col items-center justify-center gap-2", className)}>
      <Loader2
        className={cn(
          "animate-spin text-primary",
          sizeClasses[size]
        )}
      />
      {text && (
        <p className="text-sm text-muted-foreground">{text}</p>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
        {spinner}
      </div>
    )
  }

  return spinner
}

/**
 * LoadingOverlay Component
 * 
 * Full-screen loading overlay with optional text.
 * 
 * @example
 * {isLoading && <LoadingOverlay text="Loading data..." />}
 */
interface LoadingOverlayProps {
  /**
   * Loading text to display
   */
  text?: string
  /**
   * Custom className
   */
  className?: string
}

export function LoadingOverlay({ text, className }: LoadingOverlayProps) {
  return <LoadingSpinner size="lg" text={text} fullScreen className={className} />
}

