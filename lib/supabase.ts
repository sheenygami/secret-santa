import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const hasSupabase = !!(supabaseUrl && supabaseKey)

let client: SupabaseClient
if (hasSupabase) {
  client = createClient(supabaseUrl, supabaseKey)
} else {
  // @ts-ignore - dummy client for build time
  client = {} as SupabaseClient
}

export const supabase = client
