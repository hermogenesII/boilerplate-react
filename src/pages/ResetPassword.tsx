import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Container } from "@/components/layout/Container"
import { Layout } from "@/components/layout/Layout"

/**
 * Reset Password Page Component
 * 
 * Mobile-first responsive page for resetting password after clicking email link.
 * 
 * Features:
 * - Reset password form
 * - Responsive layout
 */
export default function ResetPassword() {
  return (
    <Layout className="flex items-center justify-center p-4">
      <Container maxWidth="md" className="w-full">
        <Card className="w-full max-w-md mx-auto">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl md:text-3xl font-bold">
              Reset Password
            </CardTitle>
            <CardDescription className="text-sm md:text-base">
              Enter your new password below
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResetPasswordForm />
          </CardContent>
        </Card>
      </Container>
    </Layout>
  )
}

