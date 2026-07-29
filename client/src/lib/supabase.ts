import { createClient } from '@supabase/supabase-js'

const supabaseUrl = (import.meta as unknown as { env: Record<string, string> }).env.VITE_SUPABASE_URL || import.meta.env?.VITE_SUPABASE_URL
const supabaseAnonKey = (import.meta as unknown as { env: Record<string, string> }).env.VITE_SUPABASE_ANON_KEY || import.meta.env?.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials missing or running in build/test environment.')
}

export const supabase = createClient(
  supabaseUrl || 'https://aegvojodllwtdtxqxbjs.supabase.co',
  supabaseAnonKey || 'sb_publishable_zLLBu38lghZ0EmIgXQNaAQ_D5kxO1Vg'
)
