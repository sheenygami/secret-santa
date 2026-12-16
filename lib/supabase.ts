import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Public project URL + publishable (anon) key. These are safe to expose in the
// client bundle — they are protected by Row-Level Security in Supabase.
// Environment variables override them when present.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://zhikeisqavdvfbzyfdve.supabase.co'
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_jkGiGAY9W5vafIlA6e72oQ_NsL4gIwU'

export const hasSupabase = !!(supabaseUrl && supabaseKey)

let client: SupabaseClient
if (hasSupabase) {
  client = createClient(supabaseUrl, supabaseKey)
} else {
  // @ts-ignore - dummy client for build time
  client = {} as SupabaseClient
}

export const supabase = client
