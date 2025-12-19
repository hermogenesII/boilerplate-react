import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ThemeToggle"
import { LanguageSwitcher } from "@/components/LanguageSwitcher"

/**
 * Layout Component
 * 
 * Shared layout wrapper for all pages.
 * Includes common elements like theme toggle and language switcher.
 * Mobile-first responsive design.
 * 
 * @example
 * <Layout>
 *   <YourPageContent />
 * </Layout>
 */
interface LayoutProps {
  /**
   * Page content to render
   */
  children: ReactNode
  /**
   * Show header controls (theme toggle, language switcher)
   * Defaults to true
   */
  showHeaderControls?: boolean
  /**
   * Header controls position
   * Defaults to "top-right"
   */
  headerPosition?: "top-right" | "top-left" | "top-center" | "inline"
  /**
   * Custom className for the layout container
   */
  className?: string
}

export function Layout({
  children,
  showHeaderControls = true,
  headerPosition = "top-right",
  className,
}: LayoutProps) {
  const getHeaderPositionClasses = () => {
    switch (headerPosition) {
      case "top-left":
        return "absolute top-4 left-4"
      case "top-center":
        return "absolute top-4 left-1/2 -translate-x-1/2"
      case "top-right":
        return "absolute top-4 right-4"
      case "inline":
        return "relative"
      default:
        return "absolute top-4 right-4"
    }
  }

  return (
    <div className={cn("min-h-screen bg-background", className)}>
      {/* Header Controls - Theme Toggle and Language Switcher */}
      {showHeaderControls && (
        <header
          className={`flex gap-2 z-10 ${getHeaderPositionClasses()}`}
          aria-label="Theme and language controls"
        >
          <ThemeToggle />
          <LanguageSwitcher />
        </header>
      )}
      {children}
    </div>
  )
}

