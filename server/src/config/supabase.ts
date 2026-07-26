import { createClient } from '@supabase/supabase-js'
import { env } from './env.js'

// Client for authenticated user operations (uses anon key)
export const supabaseClient = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY)

// Admin client for server-side operations (bypasses RLS)
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_KEY)
