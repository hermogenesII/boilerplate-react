import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useAuth } from "@/hooks/useAuth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Loader2 } from "lucide-react"
import { OAuthButtonGroup } from "./OAuthButton"

/**
 * Login Form Schema Factory
 * Creates schema with translated error messages
 */
const createLoginSchema = (t: (key: string) => string) => z.object({
  email: z
    .string()
    .min(1, t("errors.emailRequired"))
    .email(t("errors.emailRequired")),
  password: z
    .string()
    .min(1, t("errors.passwordRequired"))
    .min(6, t("errors.passwordTooShort")),
})

// Type will be inferred from the schema created with translations
type LoginFormValues = {
  email: string
  password: string
}

/**
 * LoginForm Component
 * 
 * Mobile-first responsive login form with React Hook Form and Zod validation.
 * Uses React 19 useActionState for form submission.
 * 
 * Features:
 * - Email and password validation
 * - Error handling and display
 * - Loading states
 * - Mobile-optimized layout
 * 
 * @example
 * <LoginForm onSuccess={() => navigate('/dashboard')} />
 */
interface LoginFormProps {
  /**
   * Callback when login is successful
   */
  onSuccess?: () => void
  /**
   * Callback when login fails
   */
  onError?: (error: Error) => void
  /**
   * OAuth providers to show (e.g., ['google', 'github'])
   * If not provided, OAuth buttons will not be shown
   */
  oauthProviders?: Array<"google" | "github" | "apple" | "facebook" | "twitter" | "discord">
  /**
   * Show divider between OAuth and email/password forms
   */
  showOAuthDivider?: boolean
}

export function LoginForm({
  onSuccess,
  onError,
  oauthProviders = ["google", "github"],
  showOAuthDivider = true,
}: LoginFormProps) {
  const { t } = useTranslation()
  const { signIn, signInAction, signInPending, signInError } = useAuth()

  // React Hook Form setup with Zod validation
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(createLoginSchema(t)),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  /**
   * Handle form submission
   * Uses React 19 form action or traditional async handler
   */
  const onSubmit = async (values: LoginFormValues) => {
    try {
      await signIn(values.email, values.password)
      onSuccess?.()
    } catch (error) {
      const err = error instanceof Error ? error : new Error("Login failed")
      form.setError("root", { message: err.message })
      onError?.(err)
    }
  }

  return (
    <Form {...form}>
      {/* OAuth Buttons - Show before email/password form */}
      {oauthProviders && oauthProviders.length > 0 && (
        <OAuthButtonGroup
          providers={oauthProviders}
          onSuccess={onSuccess}
          onError={onError}
          showDivider={showOAuthDivider}
        />
      )}

      {/* React 19: Can use form action for native form submission */}
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        action={signInAction}
        className="space-y-4 md:space-y-6"
      >
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("auth.email")}</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  {...field}
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel>{t("auth.password")}</FormLabel>
                <Link
                  to="/forgot-password"
                  className="text-sm text-primary hover:underline"
                >
                  {t("auth.forgotPassword")}
                </Link>
              </div>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t("auth.password")}
                  autoComplete="current-password"
                  {...field}
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Error Message */}
        {signInError && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
            {signInError}
          </div>
        )}

        {form.formState.errors.root && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
            {form.formState.errors.root.message}
          </div>
        )}

        {/* Submit Button - Mobile-first: Full width on mobile */}
        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={signInPending || form.formState.isSubmitting}
        >
          {signInPending || form.formState.isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("common.loading")}
            </>
          ) : (
            t("auth.signIn")
          )}
        </Button>
      </form>
    </Form>
  )
}

