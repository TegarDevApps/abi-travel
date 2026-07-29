import { createClient } from '@supabase/supabase-js'
import WebSocket from 'ws'
import { env } from './env.js'

// Polyfill global WebSocket for Node.js 20 without native experimental-websocket
if (typeof globalThis.WebSocket === 'undefined') {
  globalThis.WebSocket = WebSocket as any
}

const clientOptions = {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
  realtime: {
    transport: WebSocket as any,
  },
}

// Client for authenticated user operations (uses anon key)
export const supabaseClient = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, clientOptions)

// Admin client for server-side operations (bypasses RLS)
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_KEY, clientOptions)
