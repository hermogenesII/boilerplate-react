/**
 * Components Index
 * 
 * Central export file for all components
 */

// Error handling
export { ErrorBoundary } from "./ErrorBoundary"

// Loading states
export { LoadingSpinner, LoadingOverlay } from "./LoadingSpinner"

// Theme
export { ThemeToggle } from "./ThemeToggle"

// Language
export { LanguageSwitcher } from "./LanguageSwitcher"

// Auth components (re-exported from auth/index.ts)
export * from "./auth"

// Layout components (re-exported from layout/index.ts)
export * from "./layout"

// Protected route
export { ProtectedRoute } from "./ProtectedRoute"

