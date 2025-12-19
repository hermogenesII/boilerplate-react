import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/hooks/useTheme"

/**
 * ThemeToggle Component
 * 
 * Button component for toggling between light and dark themes.
 * Mobile-first responsive design.
 * 
 * @example
 * <ThemeToggle />
 * <ThemeToggle variant="ghost" size="icon" />
 */
interface ThemeToggleProps {
  /**
   * Button variant (defaults to "ghost")
   */
  variant?: "default" | "outline" | "ghost" | "secondary"
  /**
   * Button size (defaults to "icon")
   */
  size?: "default" | "sm" | "lg" | "icon"
  /**
   * Custom className
   */
  className?: string
}

export function ThemeToggle({
  variant = "ghost",
  size = "icon",
  className,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)

  return (
    <Button
      variant={variant}
      size={size}
      onClick={toggleTheme}
      className={className}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </Button>
  )
}

