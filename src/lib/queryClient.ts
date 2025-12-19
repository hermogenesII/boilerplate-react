import { QueryClient } from "@tanstack/react-query"

/**
 * TanStack Query Client Configuration
 * 
 * Configures React Query for server state management with Supabase.
 * 
 * Features:
 * - Automatic caching and background refetching
 * - Optimistic updates support
 * - Error handling and retry logic
 * - Stale-while-revalidate pattern
 * 
 * @example
 * // In a component:
 * import { useQuery } from '@tanstack/react-query'
 * import { supabase } from '@/lib/supabase'
 * 
 * const { data, isLoading, error } = useQuery({
 *   queryKey: ['users'],
 *   queryFn: async () => {
 *     const { data, error } = await supabase.from('users').select('*')
 *     if (error) throw error
 *     return data
 *   }
 * })
 */

/**
 * QueryClient instance with optimized defaults for Supabase
 * 
 * Default settings:
 * - Stale time: 1 minute (data considered fresh for 1 min)
 * - Cache time: 5 minutes (data kept in cache for 5 min after unused)
 * - Retry: 1 time on failure
 * - Refetch on window focus: true (refetch when user returns to tab)
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is considered fresh for 1 minute
      staleTime: 1000 * 60, // 1 minute
      // Data stays in cache for 5 minutes after last use
      gcTime: 1000 * 60 * 5, // 5 minutes (formerly cacheTime)
      // Retry failed requests once
      retry: 1,
      // Refetch when window regains focus
      refetchOnWindowFocus: true,
      // Don't refetch on mount if data is fresh
      refetchOnMount: true,
      // Don't refetch on reconnect if data is fresh
      refetchOnReconnect: true,
    },
    mutations: {
      // Retry failed mutations once
      retry: 1,
    },
  },
})

