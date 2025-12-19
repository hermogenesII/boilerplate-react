import { Navigate } from "react-router-dom"
import { useAuth } from "@/hooks/useAuth"
import { Container } from "@/components/layout/Container"

/**
 * ProtectedRoute Component
 * 
 * Wraps routes that require authentication.
 * Redirects to login page if user is not authenticated.
 * Shows loading state while checking authentication.
 * 
 * Mobile-first: Responsive loading and error states
 * 
 * @example
 * // In routes:
 * <Route path="/dashboard" element={
 *   <ProtectedRoute>
 *     <Dashboard />
 *   </ProtectedRoute>
 * } />
 */
interface ProtectedRouteProps {
  children: React.ReactNode
  /**
   * Redirect path when not authenticated (default: '/login')
   */
  redirectTo?: string
}

export function ProtectedRoute({ children, redirectTo = "/login" }: ProtectedRouteProps) {
  const { isAuthenticated, loading, initialized } = useAuth()

  // Show loading state while checking auth
  if (!initialized || loading) {
    return (
      <Container className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </Container>
    )
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  // Render protected content
  return <>{children}</>
}

