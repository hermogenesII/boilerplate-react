import { Link } from "react-router-dom"
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { Layout } from "@/components/layout/Layout"

/**
 * Forgot Password Page Component
 * 
 * Mobile-first responsive page for password reset requests.
 * 
 * Features:
 * - Forgot password form
 * - Link back to login page
 * - Responsive layout
 */
export default function ForgotPassword() {
  return (
    <Layout className="flex items-center justify-center p-4">
      <Container maxWidth="md" className="w-full">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl md:text-3xl font-bold">
              Forgot Password
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Enter your email address and we'll send you a link to reset your password
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ForgotPasswordForm
              onSuccess={() => {
                // Optional: Navigate to login after success
              }}
            />

            {/* Back to login link - Mobile-first: Stack on mobile */}
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Remember your password? </span>
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Layout>
  )
}

