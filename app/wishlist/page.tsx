'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import { getParticipants, getWishlist, addWishlistItem, deleteWishlistItem, WishlistItem } from '@/lib/db'

export default function WishlistPage() {
  const [name, setName] = useState('')
  const [gen, setGen] = useState('')
  const [items, setItems] = useState<WishlistItem[]>([])
  const [itemName, setItemName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  async function load(n: string, g: string) {
    const list = await getWishlist(n, g)
    setItems(list)
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const n = params.get('name') || ''
    const g = params.get('gen') || ''
    setName(n)
    setGen(g)

    async function init() {
      if (!g && n) {
        // Look up generation for this name
        const parts = await getParticipants()
        const p = parts.find((x) => x.name === n)
        const g2 = p?.generation || ''
        setGen(g2)
        await load(n, g2)
      } else {
        await load(n, g)
      }
      setLoading(false)
    }
    init()
  }, [])

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!itemName.trim() || !name || !gen) return
    setSaving(true)
    await addWishlistItem({ owner_name: name, generation: gen, item_name: itemName.trim(), description: description.trim() || null })
    setItemName('')
    setDescription('')
    await load(name, gen)
    setSaving(false)
  }

  async function handleDelete(id: number) {
    if (!confirm('Remove this item?')) return
    await deleteWishlistItem(id)
    await load(name, gen)
  }

  return (
    <>
      <Snowflakes />
      <nav className="navbar">
        <div className="container">
          <Link href="/" className="logo">🎄 Secret Santa</Link>
        </div>
      </nav>
      <div className="dashboard-container">
        <div className="container">
          <div className="form-card">
            <div className="auth-header">
              <span className="auth-icon">🎁</span>
              <h2 style={{fontFamily: "'Mountains of Christmas', cursive", fontSize: '2rem', color: 'var(--christmas-red)'}}>My Wishlist</h2>
              <p style={{color: '#000', fontWeight: 600}}>{name ? `${name}'s gift ideas` : 'Gift ideas'}</p>
            </div>

            {loading ? (
              <p style={{textAlign: 'center'}}>Loading...</p>
            ) : !name || !gen ? (
              <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Please pick your name first from the draw page.</p>
            ) : (
              <>
                {items.length > 0 ? (
                  <ul style={{listStyle: 'none', padding: 0, margin: '0 0 1.5rem 0'}}>
                    {items.map((w) => (
                      <li key={w.id} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', background: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '10px', padding: '0.75rem 1rem', marginBottom: '0.5rem'}}>
                        <div>
                          <strong style={{color: '#1a1a2e'}}>{w.item_name}</strong>
                          {w.description ? <p style={{color: '#6b7280', margin: '0.15rem 0 0 0', fontSize: '0.85rem'}}>{w.description}</p> : null}
                        </div>
                        <button onClick={() => handleDelete(w.id)} style={{color: '#dc2626', background: 'none', border: 'none', fontWeight: 700, cursor: 'pointer', fontSize: '1rem'}}>×</button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1.5rem', fontSize: '0.9rem'}}>No items yet. Help your Secret Santa by adding gift ideas!</p>
                )}

                <form onSubmit={handleAdd}>
                  <div className="form-group">
                    <input type="text" value={itemName} onChange={(e) => setItemName(e.target.value)} placeholder="What would you like?" required />
                  </div>
                  <div className="form-group">
                    <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Details (optional)" />
                  </div>
                  <button type="submit" className="btn btn-glow btn-block" disabled={saving}>{saving ? 'Saving...' : '➕ Add to Wishlist'}</button>
                </form>
              </>
            )}

            <Link href={`/names?name=${encodeURIComponent(name)}`} className="btn btn-glass btn-block" style={{marginTop: '1rem'}}>← Back</Link>
          </div>
        </div>
      </div>
      <footer className="footer">
        <div className="container">
          <p>❄ Secret Santa App ❄ Made with ❤ for the holidays</p>
        </div>
      </footer>
    </>
  )
}
