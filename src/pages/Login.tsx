import { Link, useNavigate } from "react-router-dom"
import { LoginForm } from "@/components/auth/LoginForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { Layout } from "@/components/layout/Layout"
import { useAuth } from "@/hooks/useAuth"
import { useEffect } from "react"

/**
 * Login Page Component
 * 
 * Mobile-first responsive login page.
 * Redirects to dashboard if already authenticated.
 * 
 * Features:
 * - Login form with validation
 * - Link to signup page
 * - Responsive layout
 */
export default function Login() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true })
    }
  }, [isAuthenticated, navigate])

  return (
    <Layout className="flex items-center justify-center p-4">
      <Container maxWidth="md" className="w-full">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl md:text-3xl font-bold">
              Welcome back
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Sign in to your account to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm
              onSuccess={() => {
                navigate("/dashboard", { replace: true })
              }}
            />

            {/* Sign up link - Mobile-first: Stack on mobile */}
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">
                Don't have an account?{" "}
              </span>
              <Link
                to="/signup"
                className="text-primary hover:underline font-medium"
              >
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Layout>
  )
}

