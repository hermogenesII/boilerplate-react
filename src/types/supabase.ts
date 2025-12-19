/**
 * Supabase Database Types
 * 
 * This file should contain generated TypeScript types from your Supabase database schema.
 * 
 * To generate types:
 * 1. Install Supabase CLI: npm install -g supabase
 * 2. Login: supabase login
 * 3. Link project: supabase link --project-ref your-project-ref
 * 4. Generate types: supabase gen types typescript --linked > src/types/supabase.ts
 * 
 * Or use the Supabase dashboard:
 * 1. Go to Settings > API
 * 2. Scroll to "TypeScript types"
 * 3. Copy the generated types and paste them here
 * 
 * For now, this is a placeholder type that allows the code to compile.
 * Replace this with your actual database types once you have a Supabase project.
 */

// Placeholder type - replace with generated types from Supabase
export type Database = {
  public: {
    Tables: {
      [key: string]: {
        Row: Record<string, unknown>
        Insert: Record<string, unknown>
        Update: Record<string, unknown>
      }
    }
    Views: {
      [key: string]: {
        Row: Record<string, unknown>
      }
    }
    Functions: {
      [key: string]: {
        Args: Record<string, unknown>
        Returns: unknown
      }
    }
  }
}

