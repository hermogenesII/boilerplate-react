import { create } from "zustand"
import type { User, Session } from "@supabase/supabase-js"
import { supabase, isSupabaseConfigured, FALLBACK_TEST_CREDENTIALS } from "@/lib/supabase"

/**
 * Supported OAuth Providers
 * 
 * These are the OAuth providers supported by Supabase.
 * Make sure to enable them in your Supabase dashboard.
 */
export type OAuthProvider =
  | "google"
  | "github"
  | "apple"
  | "facebook"
  | "twitter"
  | "discord"
  | "azure"
  | "bitbucket"
  | "gitlab"
  | "keycloak"
  | "linkedin"
  | "notion"
  | "twitch"
  | "slack"
  | "spotify"
  | "workos"
  | "zoom"

/**
 * Auth Store State Interface
 * 
 * Manages authentication state using Zustand
 * Integrates with Supabase Auth for session management
 */
interface AuthState {
  // Current user (null if not authenticated)
  user: User | null
  // Current session (null if not authenticated)
  session: Session | null
  // Loading state during auth operations
  loading: boolean
  // Initialized flag (true after first auth check)
  initialized: boolean

  // Actions
  /**
   * Set the current user and session
   * Called when user signs in or session is restored
   */
  setUser: (user: User | null, session: Session | null) => void
  /**
   * Set loading state
   */
  setLoading: (loading: boolean) => void
  /**
   * Sign in with email and password
   * Supports fallback test credentials when Supabase is not configured
   */
  signIn: (email: string, password: string) => Promise<void>
  /**
   * Sign in with OAuth provider (Google, GitHub, Apple, etc.)
   * Redirects to OAuth provider, then back to the app
   */
  signInWithOAuth: (provider: OAuthProvider, redirectTo?: string) => Promise<void>
  /**
   * Sign out the current user
   */
  signOut: () => Promise<void>
  /**
   * Initialize auth state by checking current session
   * Should be called on app mount
   */
  initialize: () => Promise<void>
}

/**
 * Auth Store
 * 
 * Zustand store for managing authentication state.
 * Automatically syncs with Supabase Auth session changes.
 * 
 * @example
 * // In a component:
 * import { useAuthStore } from '@/stores/authStore'
 * 
 * const { user, session, loading, signOut } = useAuthStore()
 * 
 * if (loading) return <div>Loading...</div>
 * if (!user) return <div>Please sign in</div>
 * 
 * return <div>Welcome, {user.email}</div>
 */
export const useAuthStore = create<AuthState>((set) => ({
  // Initial state
  user: null,
  session: null,
  loading: true,
  initialized: false,

  // Set user and session
  setUser: (user, session) => {
    set({ user, session, loading: false })
  },

  // Set loading state
  setLoading: (loading) => {
    set({ loading })
  },

  // Sign in
  signIn: async (email: string, password: string) => {
    set({ loading: true })

    // If Supabase is not configured, use fallback test credentials
    if (!isSupabaseConfigured) {
      // Check if using fallback test credentials
      if (
        email === FALLBACK_TEST_CREDENTIALS.email &&
        password === FALLBACK_TEST_CREDENTIALS.password
      ) {
        // Create a mock user object for fallback mode
        const mockUser = {
          id: "fallback-user-id",
          email: FALLBACK_TEST_CREDENTIALS.email,
          created_at: new Date().toISOString(),
          app_metadata: {},
          user_metadata: {},
          aud: "authenticated",
          confirmed_at: new Date().toISOString(),
          last_sign_in_at: new Date().toISOString(),
          role: "authenticated",
          updated_at: new Date().toISOString(),
        } as unknown as User

        const mockSession = {
          access_token: "fallback-token",
          token_type: "bearer",
          expires_in: 3600,
          expires_at: Math.floor(Date.now() / 1000) + 3600,
          refresh_token: "fallback-refresh-token",
          user: mockUser,
        } as Session

        set({
          user: mockUser,
          session: mockSession,
          loading: false,
        })
        return
      } else {
        set({ loading: false })
        throw new Error(
          `Invalid credentials. Use fallback: ${FALLBACK_TEST_CREDENTIALS.email} / ${FALLBACK_TEST_CREDENTIALS.password}`
        )
      }
    }

    // Use Supabase authentication
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) throw error

      set({
        user: data.user,
        session: data.session,
        loading: false,
      })
    } catch (error) {
      console.error("Error signing in:", error)
      set({ loading: false })
      throw error
    }
  },

  // Sign in with OAuth
  signInWithOAuth: async (provider: OAuthProvider, redirectTo?: string) => {
    set({ loading: true })

    // If Supabase is not configured, show error
    if (!isSupabaseConfigured) {
      set({ loading: false })
      throw new Error(
        "OAuth requires Supabase configuration. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file."
      )
    }

    try {
      // Default redirect URL to dashboard
      const defaultRedirectTo = redirectTo || `${window.location.origin}/dashboard`

      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: defaultRedirectTo,
          // Optional: Request additional scopes
          queryParams: {
            access_type: "offline",
            prompt: "consent",
          },
        },
      })

      if (error) throw error

      // OAuth redirects to the provider, so we don't set user/session here
      // The session will be set when the user returns from OAuth provider
      // via the onAuthStateChange listener in initialize()
      // Note: We don't reset loading here because the redirect happens immediately
    } catch (error) {
      console.error(`Error signing in with ${provider}:`, error)
      set({ loading: false })
      throw error
    }
  },

  // Sign out
  signOut: async () => {
    set({ loading: true })
    
    // If Supabase is not configured, just clear local state
    if (!isSupabaseConfigured) {
      set({ user: null, session: null, loading: false })
      return
    }

    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      set({ user: null, session: null, loading: false })
    } catch (error) {
      console.error("Error signing out:", error)
      set({ loading: false })
      throw error
    }
  },

  // Initialize auth state
  initialize: async () => {
    set({ loading: true })

    // If Supabase is not configured, use fallback mode
    if (!isSupabaseConfigured) {
      console.warn("Supabase not configured - using fallback mode")
      set({
        user: null,
        session: null,
        loading: false,
        initialized: true,
      })
      return
    }

    try {
      // Get current session
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession()

      if (error) throw error

      // Set user and session if session exists
      set({
        user: session?.user ?? null,
        session: session,
        loading: false,
        initialized: true,
      })

      // Listen for auth state changes (sign in, sign out, token refresh)
      supabase.auth.onAuthStateChange((_event, session) => {
        set({
          user: session?.user ?? null,
          session: session,
          loading: false,
        })
      })
    } catch (error) {
      console.error("Error initializing auth:", error)
      set({
        user: null,
        session: null,
        loading: false,
        initialized: true,
      })
    }
  },
}))

