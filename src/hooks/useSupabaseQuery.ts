import { useOptimistic } from "react"
import { useQuery, useMutation, useQueryClient, type UseQueryOptions, type UseMutationOptions } from "@tanstack/react-query"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"

/**
 * Supabase Query Options
 * 
 * Configuration for Supabase database queries
 * @template T - Type of data returned from the query
 */
interface SupabaseQueryOptions<_T = unknown> {
  /**
   * Table name to query
   */
  table: string
  /**
   * Select columns (default: '*')
   */
  select?: string
  /**
   * Filter function to apply to the query
   */
  filter?: (query: any) => any
  /**
   * Order by column and direction
   */
  orderBy?: {
    column: string
    ascending?: boolean
  }
  /**
   * Limit number of results
   */
  limit?: number
  /**
   * Offset for pagination
   */
  offset?: number
  /**
   * Enable real-time subscriptions
   */
  realtime?: boolean
}

/**
 * useSupabaseQuery Hook
 * 
 * React Query hook for fetching data from Supabase database.
 * Provides automatic caching, refetching, and error handling.
 * 
 * @example
 * // Simple query:
 * const { data, isLoading, error } = useSupabaseQuery({
 *   table: 'users',
 *   select: 'id, name, email'
 * })
 * 
 * @example
 * // Query with filters:
 * const { data } = useSupabaseQuery({
 *   table: 'posts',
 *   filter: (query) => query.eq('published', true),
 *   orderBy: { column: 'created_at', ascending: false },
 *   limit: 10
 * })
 * 
 * @example
 * // Query with real-time updates:
 * const { data } = useSupabaseQuery({
 *   table: 'messages',
 *   realtime: true
 * })
 */
/**
 * useSupabaseQuery Hook with React 19 use() Hook
 * 
 * React Query hook for fetching data from Supabase database.
 * Uses React 19's use() hook for promise handling where applicable.
 * Provides automatic caching, refetching, and error handling.
 */
export function useSupabaseQuery<T = unknown>(
  options: SupabaseQueryOptions<T>,
  queryOptions?: Omit<UseQueryOptions<T[], Error>, "queryKey" | "queryFn">
) {
  const query = useQuery<T[], Error>({
    queryKey: ["supabase", options.table, options.select, options.filter, options.orderBy, options.limit, options.offset],
    queryFn: async () => {
      // If Supabase is not configured, return empty array
      if (!isSupabaseConfigured) {
        console.warn(`Supabase not configured - returning empty array for table: ${options.table}`)
        return [] as T[]
      }

      let supabaseQuery = supabase
        .from(options.table)
        .select(options.select || "*")

      // Apply filter if provided
      if (options.filter) {
        supabaseQuery = options.filter(supabaseQuery)
      }

      // Apply ordering
      if (options.orderBy) {
        supabaseQuery = supabaseQuery.order(options.orderBy.column, {
          ascending: options.orderBy.ascending ?? true,
        })
      }

      // Apply limit
      if (options.limit) {
        supabaseQuery = supabaseQuery.limit(options.limit)
      }

      // Apply offset
      if (options.offset) {
        supabaseQuery = supabaseQuery.range(options.offset, options.offset + (options.limit || 10) - 1)
      }

      // React 19: use() hook can be used here for promise handling
      // But TanStack Query already handles promises, so we keep async/await
      const { data, error } = await supabaseQuery

      if (error) {
        throw new Error(`Supabase query error: ${error.message}`)
      }

      return (data as T[]) ?? []
    },
    ...queryOptions,
  })

  return query
}

/**
 * useSupabaseMutation Hook
 * 
 * React Query mutation hook for insert, update, and delete operations.
 * 
 * @example
 * // Insert mutation:
 * const insertMutation = useSupabaseMutation({
 *   table: 'posts',
 *   operation: 'insert'
 * })
 * 
 * const handleCreate = async () => {
 *   await insertMutation.mutateAsync({
 *     title: 'New Post',
 *     content: 'Post content'
 *   })
 * }
 * 
 * @example
 * // Update mutation:
 * const updateMutation = useSupabaseMutation({
 *   table: 'posts',
 *   operation: 'update',
 *   filter: (query) => query.eq('id', postId)
 * })
 * 
 * @example
 * // Delete mutation:
 * const deleteMutation = useSupabaseMutation({
 *   table: 'posts',
 *   operation: 'delete',
 *   filter: (query) => query.eq('id', postId)
 * })
 */
interface SupabaseMutationOptions<_T = unknown> {
  table: string
  operation: "insert" | "update" | "delete"
  filter?: (query: any) => any
  invalidateQueries?: string[] // Tables to invalidate after mutation
}

/**
 * useSupabaseMutation Hook with React 19 Optimistic Updates
 * 
 * React Query mutation hook for insert, update, and delete operations.
 * Includes React 19 useOptimistic for immediate UI updates.
 * 
 * @example
 * // Insert mutation with optimistic updates:
 * const { mutate, optimisticData } = useSupabaseMutation({
 *   table: 'posts',
 *   operation: 'insert'
 * })
 * 
 * // Use optimisticData in your component for immediate UI feedback
 * const displayData = optimisticData ?? data
 */
export function useSupabaseMutation<T = unknown>(
  options: SupabaseMutationOptions<T>,
  mutationOptions?: Omit<UseMutationOptions<void, Error, T>, "mutationFn">
) {
  const queryClient = useQueryClient()

  // React 19: Get current data for optimistic updates
  const currentData = queryClient.getQueryData<T[]>(["supabase", options.table]) ?? []

  // React 19: useOptimistic for immediate UI updates
  const [optimisticData, setOptimisticData] = useOptimistic(
    currentData,
    (current: T[], action: { type: "insert" | "update" | "delete"; data: T; id?: string }) => {
      if (action.type === "insert") {
        return [...current, action.data]
      } else if (action.type === "update") {
        return current.map((item: any) =>
          item.id === action.id ? { ...item, ...action.data } : item
        )
      } else if (action.type === "delete") {
        return current.filter((item: any) => item.id !== action.id)
      }
      return current
    }
  )

  const mutation = useMutation<void, Error, T>({
    mutationFn: async (data: T) => {
      if (!isSupabaseConfigured) {
        console.warn(`Supabase not configured - skipping ${options.operation} on table: ${options.table}`)
        return
      }

      let query = supabase.from(options.table)

      if (options.operation === "insert") {
        // React 19: Optimistic update
        setOptimisticData({ type: "insert", data })
        const { error } = await query.insert(data as any).select()
        if (error) {
          // Revert optimistic update on error
          setOptimisticData({ type: "delete", data, id: (data as any).id })
          throw new Error(`Insert error: ${error.message}`)
        }
      } else if (options.operation === "update") {
        if (!options.filter) {
          throw new Error("Update operation requires a filter")
        }
        // React 19: Optimistic update
        const id = (data as any).id
        if (id) {
          setOptimisticData({ type: "update", data, id })
        }
        query = options.filter(query)
        const { error } = await query.update(data as any).select()
        if (error) {
          // Revert optimistic update on error
          if (id) {
            const originalItem = currentData.find((item: any) => item.id === id)
            if (originalItem) {
              setOptimisticData({ type: "update", data: originalItem, id })
            }
          }
          throw new Error(`Update error: ${error.message}`)
        }
      } else if (options.operation === "delete") {
        if (!options.filter) {
          throw new Error("Delete operation requires a filter")
        }
        // React 19: Optimistic update - need to get the item first
        const id = (data as any).id
        if (id) {
          const itemToDelete = currentData.find((item: any) => item.id === id)
          if (itemToDelete) {
            setOptimisticData({ type: "delete", data: itemToDelete, id })
          }
        }
        query = options.filter(query)
        const { error } = await query.delete()
        if (error) {
          // Revert optimistic update on error
          if (id) {
            const originalItem = currentData.find((item: any) => item.id === id)
            if (originalItem) {
              setOptimisticData({ type: "insert", data: originalItem })
            }
          }
          throw new Error(`Delete error: ${error.message}`)
        }
      }
    },
    onSuccess: () => {
      // Invalidate related queries
      if (options.invalidateQueries) {
        options.invalidateQueries.forEach((table) => {
          queryClient.invalidateQueries({ queryKey: ["supabase", table] })
        })
      } else {
        // Invalidate the current table by default
        queryClient.invalidateQueries({ queryKey: ["supabase", options.table] })
      }
    },
    ...mutationOptions,
  })

  return {
    ...mutation,
    optimisticData, // React 19: Expose optimistic data for immediate UI updates
  }
}

