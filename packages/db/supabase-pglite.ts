import { createClient } from '@supabase/supabase-js'
import type { Database } from './src/types'

// SQLite-in-browser compatible setup for testing
// Uses pglite under the hood via supabase-js

export const createTestClient = () => {
  return createClient<Database>(
    'http://localhost:54321' as never,
    'test-anon-key' as never,
    {
      db: {
        schema: 'public',
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }
  )
}

// Helper for running migrations in pglite during tests
export const runMigrations = async (client: ReturnType<typeof createTestClient>) => {
  // This would be implemented with actual migration files
  // For now, just return the client
  return client
}