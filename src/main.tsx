import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { QueryClientProvider } from "@tanstack/react-query"
import { queryClient } from "@/lib/queryClient"
import { useAuthStore } from "@/stores/authStore"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { Toaster } from "sonner"
import { initTheme } from "@/lib/theme"
import "@/lib/i18n" // Initialize i18n
import "./index.css"
import App from "./App.tsx"

/**
 * Initialize authentication state on app mount
 * This ensures the auth store is synced with Supabase session
 */
function initializeAuth() {
  useAuthStore.getState().initialize()
}

// Initialize theme before rendering
initTheme()

// Initialize auth before rendering
initializeAuth()

/**
 * Application Entry Point
 * 
 * Sets up providers:
 * - QueryClientProvider: TanStack Query for server state management
 * - StrictMode: React development mode checks
 * 
 * Initializes:
 * - Authentication state (Supabase session check)
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <App />
        <Toaster position="top-center" richColors />
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
)
