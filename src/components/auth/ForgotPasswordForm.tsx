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
import { toastSuccess, toastError } from "@/lib/toast"

/**
 * Forgot Password Form Schema
 * Validates email input
 */
const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
})

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>

/**
 * ForgotPasswordForm Component
 * 
 * Mobile-first responsive form for password reset requests.
 * Sends password reset email via Supabase.
 * 
 * Features:
 * - Email validation
 * - Error handling and display
 * - Loading states
 * - Success confirmation
 * - Mobile-optimized layout
 * 
 * @example
 * <ForgotPasswordForm onSuccess={() => navigate('/login')} />
 */
interface ForgotPasswordFormProps {
  /**
   * Callback when password reset email is sent successfully
   */
  onSuccess?: () => void
  /**
   * Callback when password reset fails
   */
  onError?: (error: Error) => void
}

export function ForgotPasswordForm({ onSuccess, onError }: ForgotPasswordFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // React Hook Form setup with Zod validation
  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  /**
   * Handle form submission
   */
  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setIsSubmitting(true)

    try {
      if (!isSupabaseConfigured) {
        throw new Error(
          "Supabase is not configured. Please configure your Supabase credentials."
        )
      }

      // Send password reset email
      const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })

      if (error) {
        throw new Error(error.message)
      }

      setIsSuccess(true)
      toastSuccess(
        "Password reset email sent",
        "Check your email for instructions to reset your password."
      )
      onSuccess?.()
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to send password reset email"
      form.setError("root", { message: errorMessage })
      toastError("Error", errorMessage)
      onError?.(err instanceof Error ? err : new Error(errorMessage))
    } finally {
      setIsSubmitting(false)
    }
  }

  // Show success message if email was sent
  if (isSuccess) {
    return (
      <div className="space-y-4 text-center">
        <div className="rounded-lg bg-green-50 dark:bg-green-900/20 p-4 border border-green-200 dark:border-green-800">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            Password reset email sent!
          </p>
          <p className="text-xs text-green-600 dark:text-green-300 mt-1">
            Check your email for instructions to reset your password.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            setIsSuccess(false)
            form.reset()
          }}
          className="w-full"
        >
          Send Another Email
        </Button>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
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
              <p className="text-xs text-muted-foreground">
                We'll send you a link to reset your password
              </p>
            </FormItem>
          )}
        />

        {/* Error Message */}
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
              Sending...
            </>
          ) : (
            "Send Reset Link"
          )}
        </Button>
      </form>
    </Form>
  )
}

