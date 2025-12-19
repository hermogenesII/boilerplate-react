import { useState, useOptimistic } from "react"
import { supabase, isSupabaseConfigured } from "@/lib/supabase"

/**
 * File Upload Progress
 */
interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

/**
 * useSupabaseStorage Hook
 * 
 * Hook for managing file uploads and downloads with Supabase Storage.
 * Provides upload progress tracking and error handling.
 * 
 * @example
 * // Upload a file:
 * const { uploadFile, progress, uploading, error } = useSupabaseStorage()
 * 
 * const handleUpload = async () => {
 *   const file = event.target.files[0]
 *   const url = await uploadFile('avatars', file, 'user-123.jpg')
 *   console.log('File uploaded:', url)
 * }
 * 
 * @example
 * // Download a file:
 * const { downloadFile } = useSupabaseStorage()
 * const url = await downloadFile('avatars', 'user-123.jpg')
 */
export function useSupabaseStorage() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState<UploadProgress | null>(null)
  const [error, setError] = useState<Error | null>(null)

  // React 19: useOptimistic for immediate UI feedback on uploads
  const [optimisticFiles, setOptimisticFiles] = useOptimistic(
    [] as string[],
    (current: string[], newFile: string) => [...current, newFile]
  )

  /**
   * Upload a file to Supabase Storage
   * 
   * @param bucket - Storage bucket name
   * @param file - File to upload
   * @param path - Path in the bucket (e.g., 'folder/filename.jpg')
   * @param options - Upload options (upsert, cacheControl, etc.)
   * @returns Public URL of the uploaded file
   */
  const uploadFile = async (
    bucket: string,
    file: File,
    path: string,
    options?: {
      upsert?: boolean
      cacheControl?: string
      contentType?: string
    }
  ): Promise<string> => {
    setUploading(true)
    setError(null)
    setProgress({ loaded: 0, total: file.size, percentage: 0 })

    try {
      if (!isSupabaseConfigured) {
        throw new Error("Supabase is not configured. Cannot upload files.")
      }

      // Validate file size (max 10MB by default)
      const maxSize = 10 * 1024 * 1024 // 10MB
      if (file.size > maxSize) {
        throw new Error(`File size exceeds maximum allowed size of ${maxSize / 1024 / 1024}MB`)
      }

      // Upload file
      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(path, file, {
          upsert: options?.upsert ?? true,
          cacheControl: options?.cacheControl ?? "3600",
          contentType: options?.contentType ?? file.type,
        })

      if (uploadError) {
        throw new Error(`Upload error: ${uploadError.message}`)
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from(bucket).getPublicUrl(path)

      // React 19: Optimistic update - add file URL immediately
      setOptimisticFiles(publicUrl)

      setProgress({ loaded: file.size, total: file.size, percentage: 100 })
      setUploading(false)

      return publicUrl
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown upload error")
      setError(error)
      setUploading(false)
      setProgress(null)
      throw error
    }
  }

  /**
   * Download/get public URL of a file
   * 
   * @param bucket - Storage bucket name
   * @param path - Path to the file in the bucket
   * @returns Public URL of the file
   */
  const getPublicUrl = (bucket: string, path: string): string => {
    if (!isSupabaseConfigured) {
      console.warn("Supabase is not configured. Returning placeholder URL.")
      return `https://placeholder.com/${path}`
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(path)

    return publicUrl
  }

  /**
   * Delete a file from Supabase Storage
   * 
   * @param bucket - Storage bucket name
   * @param path - Path to the file in the bucket
   */
  const deleteFile = async (bucket: string, path: string): Promise<void> => {
    setError(null)

    try {
      if (!isSupabaseConfigured) {
        throw new Error("Supabase is not configured. Cannot delete files.")
      }

      const { error: deleteError } = await supabase.storage
        .from(bucket)
        .remove([path])

      if (deleteError) {
        throw new Error(`Delete error: ${deleteError.message}`)
      }
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown delete error")
      setError(error)
      throw error
    }
  }

  /**
   * List files in a bucket/folder
   * 
   * @param bucket - Storage bucket name
   * @param folder - Folder path (optional)
   * @returns Array of file objects
   */
  const listFiles = async (bucket: string, folder?: string) => {
    try {
      if (!isSupabaseConfigured) {
        console.warn("Supabase is not configured. Returning empty file list.")
        return []
      }

      const { data, error: listError } = await supabase.storage
        .from(bucket)
        .list(folder)

      if (listError) {
        throw new Error(`List error: ${listError.message}`)
      }

      return data ?? []
    } catch (err) {
      const error = err instanceof Error ? err : new Error("Unknown list error")
      setError(error)
      throw error
    }
  }

  return {
    // State
    uploading,
    progress,
    error,
    optimisticFiles, // React 19: Optimistic file list for immediate UI updates

    // Actions
    uploadFile,
    getPublicUrl,
    deleteFile,
    listFiles,
  }
}

