import { Link, useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { SignupForm } from "@/components/auth/SignupForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { Layout } from "@/components/layout/Layout"
import { useAuth } from "@/hooks/useAuth"
import { useEffect } from "react"

/**
 * Signup Page Component
 * 
 * Mobile-first responsive signup page.
 * Redirects to dashboard if already authenticated.
 * 
 * Features:
 * - Signup form with validation
 * - Link to login page
 * - Responsive layout
 */
export default function Signup() {
  const { t } = useTranslation()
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
              {t("auth.createAccountTitle")}
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              {t("auth.enterInfo")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SignupForm
              onSuccess={() => {
                navigate("/dashboard", { replace: true })
              }}
            />

            {/* Login link - Mobile-first: Stack on mobile */}
            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">
                {t("auth.alreadyHaveAccount")}{" "}
              </span>
              <Link
                to="/login"
                className="text-primary hover:underline font-medium"
              >
                {t("auth.signIn")}
              </Link>
            </div>
          </CardContent>
        </Card>
      </Container>
    </Layout>
  )
}

