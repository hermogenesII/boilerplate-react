import { createClient } from "@supabase/supabase-js"

/**
 * Supabase Client Configuration
 * 
 * Creates a Supabase client instance for authentication, database, and storage operations.
 * 
 * Environment Variables Required:
 * - VITE_SUPABASE_URL: Your Supabase project URL
 * - VITE_SUPABASE_ANON_KEY: Your Supabase anonymous/public key
 * 
 * @example
 * // In a component or hook:
 * import { supabase } from '@/lib/supabase'
 * 
 * // Authentication
 * const { data, error } = await supabase.auth.signInWithPassword({
 *   email: 'user@example.com',
 *   password: 'password'
 * })
 * 
 * // Database query
 * const { data, error } = await supabase
 *   .from('table_name')
 *   .select('*')
 * 
 * // Storage upload
 * const { data, error } = await supabase.storage
 *   .from('bucket_name')
 *   .upload('path/to/file', file)
 */

// Get environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Check if Supabase is configured
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey)

// Fallback test credentials (for development when Supabase is not configured)
export const FALLBACK_TEST_CREDENTIALS = {
  email: "test@test.com",
  password: "asdfgh",
} as const

/**
 * Supabase client instance
 * 
 * This client is used for:
 * - Authentication (sign up, sign in, sign out, session management)
 * - Database operations (queries, inserts, updates, deletes)
 * - Storage operations (file uploads, downloads, deletions)
 * - Real-time subscriptions
 * 
 * Fallback: If Supabase URL/key are not configured, uses placeholder values.
 * In this case, authentication will need to be handled via fallback mechanism.
 */
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        // Auto-refresh session
        autoRefreshToken: true,
        // Persist session in localStorage
        persistSession: true,
        // Detect session from URL (for OAuth callbacks)
        detectSessionInUrl: true,
      },
    })
  : // Fallback: Create a client with placeholder values (will fail on actual operations)
    createClient("https://placeholder.supabase.co", "placeholder-key", {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })

// Log warning if Supabase is not configured
if (!isSupabaseConfigured) {
  console.warn(
    "⚠️ Supabase is not configured. Using fallback mode.",
    "\nTo configure Supabase:",
    "\n1. Create a .env file with VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY",
    "\n2. Or use fallback test credentials:",
    `\n   Email: ${FALLBACK_TEST_CREDENTIALS.email}`,
    `\n   Password: ${FALLBACK_TEST_CREDENTIALS.password}`
  )
}

