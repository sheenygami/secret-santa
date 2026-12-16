import { supabase, hasSupabase } from './supabase'
export { hasSupabase }

export interface Participant {
  id: number
  name: string
  family: string | null
  generation: string | null
  cannot_draw: string | null
  cannot_draw_year: number | null
  created_at: string
}

export interface Family {
  id: number
  name: string
  order_num: number
  created_at: string
}

export interface Assignment {
  id: number
  drawer_name: string
  giftee_name: string
  generation: string
  created_at: string
}

// Participants
export async function getParticipants(): Promise<Participant[]> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_participants')
    return raw ? JSON.parse(raw) : []
  }
  const { data, error } = await supabase.from('participants').select('*').order('created_at')
  if (error) {
    console.error(error)
    return []
  }
  return data || []
}

export async function addParticipant(part: Omit<Participant, 'id' | 'created_at'>): Promise<Participant | null> {
  if (!hasSupabase) {
    const all = await getParticipants()
    const newP = { ...part, id: Date.now(), created_at: new Date().toISOString() }
    all.push(newP as Participant)
    localStorage.setItem('santa_participants', JSON.stringify(all))
    return newP as Participant
  }
  const { data, error } = await supabase.from('participants').insert(part).select().single()
  if (error) { console.error(error); return null }
  return data
}

export async function deleteParticipant(id: number): Promise<void> {
  if (!hasSupabase) {
    const all = await getParticipants()
    const filtered = all.filter((p) => p.id !== id)
    localStorage.setItem('santa_participants', JSON.stringify(filtered))
    return
  }
  await supabase.from('participants').delete().eq('id', id)
}

export async function updateParticipant(id: number, updates: Partial<Participant>): Promise<void> {
  if (!hasSupabase) {
    const all = await getParticipants()
    const idx = all.findIndex((p) => p.id === id)
    if (idx >= 0) {
      all[idx] = { ...all[idx], ...updates }
      localStorage.setItem('santa_participants', JSON.stringify(all))
    }
    return
  }
  await supabase.from('participants').update(updates).eq('id', id)
}

// Families
export async function getFamilies(): Promise<Family[]> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_families')
    return raw ? JSON.parse(raw) : []
  }
  const { data, error } = await supabase.from('families').select('*').order('order_num')
  if (error) { console.error(error); return [] }
  return data || []
}

export async function addFamily(fam: Omit<Family, 'id' | 'created_at'>): Promise<Family | null> {
  if (!hasSupabase) {
    const all = await getFamilies()
    const newF = { ...fam, id: Date.now(), created_at: new Date().toISOString() }
    all.push(newF as Family)
    all.sort((a, b) => (a.order_num || 99) - (b.order_num || 99))
    localStorage.setItem('santa_families', JSON.stringify(all))
    return newF as Family
  }
  const { data, error } = await supabase.from('families').insert(fam).select().single()
  if (error) { console.error(error); return null }
  return data
}

export async function deleteFamily(id: number): Promise<void> {
  if (!hasSupabase) {
    const all = await getFamilies()
    const filtered = all.filter((f) => f.id !== id)
    localStorage.setItem('santa_families', JSON.stringify(filtered))
    return
  }
  await supabase.from('families').delete().eq('id', id)
}

// Assignments
export async function getAssignments(): Promise<Assignment[]> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_assignments')
    return raw ? JSON.parse(raw) : []
  }
  const { data, error } = await supabase.from('assignments').select('*')
  if (error) { console.error(error); return [] }
  return data || []
}

export async function addAssignment(ass: Omit<Assignment, 'id' | 'created_at'>): Promise<void> {
  if (!hasSupabase) {
    const all = await getAssignments()
    all.push({ ...ass, id: Date.now(), created_at: new Date().toISOString() } as Assignment)
    localStorage.setItem('santa_assignments', JSON.stringify(all))
    return
  }
  await supabase.from('assignments').insert(ass)
}

// Reset everything (admin)
export async function resetAll(): Promise<void> {
  if (!hasSupabase) {
    localStorage.removeItem('santa_assignments')
    localStorage.removeItem('santa_wishlists')
    const all = await getParticipants()
    const cleared = all.map((p) => ({ ...p, cannot_draw: null, cannot_draw_year: null }))
    localStorage.setItem('santa_participants', JSON.stringify(cleared))
    return
  }
  await supabase.from('assignments').delete().neq('id', 0)
  const { data } = await supabase.from('participants').select('id')
  if (data) {
    for (const row of data) {
      await supabase.from('participants').update({ cannot_draw: null, cannot_draw_year: null }).eq('id', row.id)
    }
  }
}

// Wishlists
export interface WishlistItem {
  id: number
  owner_name: string
  generation: string
  item_name: string
  description: string | null
  created_at: string
}

export async function getWishlist(ownerName: string, generation?: string): Promise<WishlistItem[]> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_wishlists')
    const all: WishlistItem[] = raw ? JSON.parse(raw) : []
    return all.filter((w) => w.owner_name === ownerName && (!generation || w.generation === generation))
  }
  let q = supabase.from('wishlists').select('*').eq('owner_name', ownerName)
  if (generation) q = q.eq('generation', generation)
  const { data, error } = await q.order('created_at', { ascending: false })
  if (error) { console.error(error); return [] }
  return data || []
}

export async function addWishlistItem(item: Omit<WishlistItem, 'id' | 'created_at'>): Promise<void> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_wishlists')
    const all: WishlistItem[] = raw ? JSON.parse(raw) : []
    all.push({ ...item, id: Date.now(), created_at: new Date().toISOString() })
    localStorage.setItem('santa_wishlists', JSON.stringify(all))
    return
  }
  await supabase.from('wishlists').insert(item)
}

export async function deleteWishlistItem(id: number): Promise<void> {
  if (!hasSupabase) {
    const raw = localStorage.getItem('santa_wishlists')
    const all: WishlistItem[] = raw ? JSON.parse(raw) : []
    localStorage.setItem('santa_wishlists', JSON.stringify(all.filter((w) => w.id !== id)))
    return
  }
  await supabase.from('wishlists').delete().eq('id', id)
}
