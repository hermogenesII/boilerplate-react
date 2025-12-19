import { useState, useEffect } from "react"
import { getTheme, setTheme, applyTheme } from "@/lib/theme"
import type { Theme } from "@/lib/theme"

/**
 * useTheme Hook
 * 
 * React hook for managing theme (light/dark/system).
 * Provides theme state and functions to change theme.
 * 
 * @example
 * const { theme, setTheme, toggleTheme } = useTheme()
 * 
 * <button onClick={toggleTheme}>
 *   Current theme: {theme}
 * </button>
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => getTheme())

  /**
   * Update theme state and apply it
   */
  const updateTheme = (newTheme: Theme) => {
    setTheme(newTheme)
    setThemeState(newTheme)
  }

  /**
   * Toggle between light and dark (skips system)
   */
  const toggleTheme = () => {
    const currentTheme = getTheme()
    if (currentTheme === "light") {
      updateTheme("dark")
    } else if (currentTheme === "dark") {
      updateTheme("light")
    } else {
      // If system, toggle to opposite of current system preference
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
      updateTheme(systemTheme === "dark" ? "light" : "dark")
    }
  }

  /**
   * Listen for theme changes from other tabs/windows
   */
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "theme" && e.newValue) {
        const newTheme = e.newValue as Theme
        setThemeState(newTheme)
        applyTheme(newTheme)
      }
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  /**
   * Listen for system theme changes when theme is "system"
   */
  useEffect(() => {
    if (theme !== "system") return

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const handleChange = () => applyTheme("system")

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [theme])

  return {
    theme,
    setTheme: updateTheme,
    toggleTheme,
  }
}

