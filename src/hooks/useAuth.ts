import { useActionState, useOptimistic } from "react"
import { useAuthStore } from "@/stores/authStore"

/**
 * useAuth Hook
 * 
 * Convenient hook for accessing authentication state and actions.
 * Combines Zustand auth store with React 19 hooks for enhanced functionality.
 * 
 * Features:
 * - Access current user and session
 * - Sign in/out functionality with React 19 useActionState
 * - Optimistic updates with useOptimistic
 * - Loading and initialization states
 * - Automatic auth state updates
 * 
 * @example
 * // In a component:
 * const { user, session, loading, signIn, signOut, isAuthenticated } = useAuth()
 * 
 * if (loading) return <div>Loading...</div>
 * if (!isAuthenticated) return <div>Please sign in</div>
 * 
 * return <div>Welcome, {user.email}</div>
 * 
 * @example
 * // Sign in with action state:
 * const { signInAction, signInPending } = useAuth()
 * 
 * const handleSubmit = (formData: FormData) => {
 *   signInAction(formData.get('email'), formData.get('password'))
 * }
 */
export function useAuth() {
  const {
    user,
    session,
    loading,
    initialized,
    signIn: storeSignIn,
    signInWithOAuth: storeSignInWithOAuth,
    signOut: storeSignOut,
    setUser,
    setLoading,
  } = useAuthStore()

  /**
   * React 19 useActionState for sign in with form action support
   * Provides pending state and error handling
   */
  const [signInState, signInAction, signInPending] = useActionState(
    async (_prevState: { error: string | null } | null, formData: FormData) => {
      const email = formData.get("email") as string
      const password = formData.get("password") as string

      if (!email || !password) {
        return { error: "Email and password are required" }
      }

      try {
        await storeSignIn(email, password)
        return { error: null }
      } catch (error) {
        return {
          error: error instanceof Error ? error.message : "Sign in failed",
        }
      }
    },
    null
  )

  /**
   * React 19 useOptimistic for optimistic sign out
   * Immediately updates UI before server confirmation
   */
  const [optimisticUser, setOptimisticUser] = useOptimistic(
    user,
    (_currentUser, _action: "signout") => null
  )

  /**
   * Sign out with optimistic update
   */
  const signOut = async () => {
    setOptimisticUser("signout")
    await storeSignOut()
  }

  /**
   * Check if user is authenticated
   */
  const isAuthenticated = !!optimisticUser && !!session

  /**
   * Check if user is not authenticated
   */
  const isUnauthenticated = !optimisticUser && !session && initialized && !loading

  return {
    // State
    user: optimisticUser,
    session,
    loading: loading || signInPending,
    initialized,
    isAuthenticated,
    isUnauthenticated,
    signInError: signInState?.error ?? null,

    // Actions
    signIn: storeSignIn,
    signInAction, // React 19 form action
    signInPending,
    signInWithOAuth: storeSignInWithOAuth, // OAuth sign in
    signOut,
    setUser,
    setLoading,
  }
}

