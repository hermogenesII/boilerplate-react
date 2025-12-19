import { toast } from "sonner"

/**
 * Toast Notification Utilities
 * 
 * Wrapper functions for consistent toast notifications across the app.
 * Uses sonner for toast notifications.
 * 
 * @example
 * import { toastSuccess, toastError } from '@/lib/toast'
 * 
 * toastSuccess('Operation completed successfully!')
 * toastError('Something went wrong')
 */

/**
 * Show success toast
 */
export function toastSuccess(message: string, description?: string) {
  return toast.success(message, {
    description,
    duration: 4000,
  })
}

/**
 * Show error toast
 */
export function toastError(message: string, description?: string) {
  return toast.error(message, {
    description,
    duration: 5000,
  })
}

/**
 * Show info toast
 */
export function toastInfo(message: string, description?: string) {
  return toast.info(message, {
    description,
    duration: 4000,
  })
}

/**
 * Show warning toast
 */
export function toastWarning(message: string, description?: string) {
  return toast.warning(message, {
    description,
    duration: 4000,
  })
}

/**
 * Show loading toast (returns dismiss function)
 */
export function toastLoading(message: string) {
  return toast.loading(message)
}

/**
 * Show promise toast (automatically handles success/error)
 */
export function toastPromise<T>(
  promise: Promise<T>,
  messages: {
    loading: string
    success: string | ((data: T) => string)
    error: string | ((error: Error) => string)
  }
) {
  return toast.promise(promise, messages)
}

