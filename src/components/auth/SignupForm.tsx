import { useTranslation } from "react-i18next"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"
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
import { useState } from "react"
import { OAuthButtonGroup } from "./OAuthButton"

/**
 * Signup Form Schema Factory
 * Creates schema with translated error messages
 */
const createSignupSchema = (t: (key: string) => string) => z
  .object({
    email: z
      .string()
      .min(1, t("errors.emailRequired"))
      .email(t("errors.emailRequired")),
    password: z
      .string()
      .min(1, t("errors.passwordRequired"))
      .min(6, t("errors.passwordTooShort")),
    confirmPassword: z.string().min(1, t("errors.passwordRequired")),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t("errors.passwordsDoNotMatch"),
    path: ["confirmPassword"],
  })

// Type will be inferred from the schema created with translations
type SignupFormValues = {
  email: string
  password: string
  confirmPassword: string
}

/**
 * SignupForm Component
 * 
 * Mobile-first responsive signup form with React Hook Form and Zod validation.
 * 
 * Features:
 * - Email, password, and confirm password validation
 * - Password matching validation
 * - Error handling and display
 * - Loading states
 * - Mobile-optimized layout
 * 
 * @example
 * <SignupForm onSuccess={() => navigate('/dashboard')} />
 */
interface SignupFormProps {
  /**
   * Callback when signup is successful
   */
  onSuccess?: () => void
  /**
   * Callback when signup fails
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

export function SignupForm({
  onSuccess,
  onError,
  oauthProviders = ["google", "github"],
  showOAuthDivider = true,
}: SignupFormProps) {
  const { t } = useTranslation()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // React Hook Form setup with Zod validation
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(createSignupSchema(t)),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  })

  /**
   * Handle form submission
   */
  const onSubmit = async (values: SignupFormValues) => {
    setIsSubmitting(true)
    setError(null)

    try {
      if (!isSupabaseConfigured) {
        throw new Error(
          "Supabase is not configured. Please configure your Supabase credentials."
        )
      }

      // Sign up with Supabase
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          emailRedirectTo: `${window.location.origin}/dashboard`,
        },
      })

      if (signUpError) {
        throw new Error(signUpError.message)
      }

      if (data.user) {
        onSuccess?.()
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Sign up failed"
      setError(errorMessage)
      form.setError("root", { message: errorMessage })
      onError?.(err instanceof Error ? err : new Error(errorMessage))
    } finally {
      setIsSubmitting(false)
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

      <form
        onSubmit={form.handleSubmit(onSubmit)}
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
              <FormLabel>{t("auth.password")}</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t("auth.password")}
                  autoComplete="new-password"
                  {...field}
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
              <p className="text-xs text-muted-foreground">
                {t("errors.passwordTooShort")}
              </p>
            </FormItem>
          )}
        />

        {/* Confirm Password Field */}
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("auth.confirmPassword")}</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t("auth.confirmPassword")}
                  autoComplete="new-password"
                  {...field}
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Error Message */}
        {error && (
          <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
            {error}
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
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {t("common.loading")}
            </>
          ) : (
            t("auth.createAccount")
          )}
        </Button>
      </form>
    </Form>
  )
}

