/**
 * Theme Management
 * 
 * Handles dark mode/light mode theme switching.
 * Uses Tailwind's dark mode classes and localStorage for persistence.
 * 
 * @example
 * import { useTheme, ThemeProvider } from '@/lib/theme'
 * 
 * function App() {
 *   const { theme, setTheme, toggleTheme } = useTheme()
 *   return <button onClick={toggleTheme}>Toggle Theme</button>
 * }
 */

export type Theme = "light" | "dark" | "system"

const THEME_STORAGE_KEY = "theme"
const THEME_ATTRIBUTE = "data-theme"

/**
 * Get system theme preference
 */
function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

/**
 * Get stored theme or system preference
 */
export function getTheme(): Theme {
  if (typeof window === "undefined") return "system"
  const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null
  return stored || "system"
}

/**
 * Apply theme to document
 */
export function applyTheme(theme: Theme) {
  if (typeof document === "undefined") return

  const root = document.documentElement
  const actualTheme = theme === "system" ? getSystemTheme() : theme

  root.setAttribute(THEME_ATTRIBUTE, actualTheme)
  root.classList.toggle("dark", actualTheme === "dark")
}

/**
 * Set and persist theme
 */
export function setTheme(theme: Theme) {
  if (typeof window === "undefined") return
  localStorage.setItem(THEME_STORAGE_KEY, theme)
  applyTheme(theme)
}

/**
 * Initialize theme on page load
 */
export function initTheme() {
  const theme = getTheme()
  applyTheme(theme)

  // Listen for system theme changes
  if (typeof window !== "undefined") {
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", () => {
        const currentTheme = getTheme()
        if (currentTheme === "system") {
          applyTheme("system")
        }
      })
  }
}

