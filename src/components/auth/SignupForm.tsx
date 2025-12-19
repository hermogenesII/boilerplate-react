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
 * Signup Form Schema
 * Validates email, password, and confirm password
 */
const signupSchema = z
  .object({
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

type SignupFormValues = z.infer<typeof signupSchema>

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
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // React Hook Form setup with Zod validation
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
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
              <FormLabel>Email</FormLabel>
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
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Create a password"
                  autoComplete="new-password"
                  {...field}
                  className="w-full"
                />
              </FormControl>
              <FormMessage />
              <p className="text-xs text-muted-foreground">
                Must be at least 6 characters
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
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Confirm your password"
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
              Creating account...
            </>
          ) : (
            "Create Account"
          )}
        </Button>
      </form>
    </Form>
  )
}

