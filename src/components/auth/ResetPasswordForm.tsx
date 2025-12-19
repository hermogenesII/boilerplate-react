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
import { useState, useEffect } from "react"
import { toastSuccess, toastError } from "@/lib/toast"
import { useNavigate } from "react-router-dom"

/**
 * Reset Password Form Schema
 * Validates password and confirm password
 */
const resetPasswordSchema = z
  .object({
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

type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>

/**
 * ResetPasswordForm Component
 * 
 * Mobile-first responsive form for resetting password after clicking email link.
 * 
 * Features:
 * - Password and confirm password validation
 * - Password matching validation
 * - Error handling and display
 * - Loading states
 * - Success confirmation
 * - Mobile-optimized layout
 * 
 * @example
 * <ResetPasswordForm onSuccess={() => navigate('/login')} />
 */
interface ResetPasswordFormProps {
  /**
   * Callback when password is reset successfully
   */
  onSuccess?: () => void
  /**
   * Callback when password reset fails
   */
  onError?: (error: Error) => void
}

export function ResetPasswordForm({ onSuccess, onError }: ResetPasswordFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  // React Hook Form setup with Zod validation
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  /**
   * Check if user has a valid password reset session
   */
  useEffect(() => {
    const checkSession = async () => {
      if (!isSupabaseConfigured) {
        toastError("Error", "Supabase is not configured.")
        return
      }

      const {
        data: { session },
      } = await supabase.auth.getSession()

      // If no session, user might not have clicked the email link
      if (!session) {
        toastError(
          "Invalid link",
          "This password reset link is invalid or has expired. Please request a new one."
        )
        navigate("/forgot-password")
      }
    }

    checkSession()
  }, [navigate])

  /**
   * Handle form submission
   */
  const onSubmit = async (values: ResetPasswordFormValues) => {
    setIsSubmitting(true)

    try {
      if (!isSupabaseConfigured) {
        throw new Error(
          "Supabase is not configured. Please configure your Supabase credentials."
        )
      }

      // Update password
      const { error } = await supabase.auth.updateUser({
        password: values.password,
      })

      if (error) {
        throw new Error(error.message)
      }

      toastSuccess("Password reset successfully", "You can now sign in with your new password.")
      onSuccess?.()
      
      // Navigate to login after a short delay
      setTimeout(() => {
        navigate("/login")
      }, 2000)
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to reset password"
      form.setError("root", { message: errorMessage })
      toastError("Error", errorMessage)
      onError?.(err instanceof Error ? err : new Error(errorMessage))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 md:space-y-6">
        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>New Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your new password"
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
              <FormLabel>Confirm New Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Confirm your new password"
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
              Resetting Password...
            </>
          ) : (
            "Reset Password"
          )}
        </Button>
      </form>
    </Form>
  )
}

