'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import { getParticipants, getAssignments } from '@/lib/db'

export default function NamesPage() {
  const [names, setNames] = useState<{ name: string; status: string }[]>([])
  const [genLabel, setGenLabel] = useState('')
  const [userName, setUserName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const params = new URLSearchParams(window.location.search)
      const userName = params.get('name') || ''
      setUserName(userName)

      const parts = await getParticipants()
      const assignments = await getAssignments()

      // Find generation for this user
      const userPart = parts.find((p) => p.name === userName)
      const userGen = userPart?.generation
      setGenLabel(userGen || '')

      // Get names in same generation
      const genNames = userGen
        ? parts.filter((p) => p.generation === userGen)
        : parts

      // Sort alphabetically
      genNames.sort((a, b) => a.name.localeCompare(b.name))

      // Build status list
      const doneSet = new Set(assignments.map((a) => a.drawer_name))
      const list = genNames.map((p) => ({
        name: p.name,
        status: doneSet.has(p.name) ? 'done' : 'waiting'
      }))

      setNames(list)
      setLoading(false)
    }
    load()
  }, [])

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
          <div style={{background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-soft)', marginTop: '0.25rem'}}>
            {genLabel && (
              <p style={{fontSize: '0.8rem', color: '#6b7280', margin: '0 0 0.75rem 0', textAlign: 'center', fontWeight: 500}}>{genLabel}</p>
            )}
            {loading ? (
              <p style={{textAlign: 'center'}}>Loading...</p>
            ) : names.length > 0 ? (
              <table style={{width: '100%', borderCollapse: 'separate', borderSpacing: 0}}>
                <thead>
                  <tr>
                    <th style={{background: '#cbcccc', color: '#1f2937', padding: '0.5rem 1rem', textAlign: 'left', fontWeight: 600, fontSize: '0.9rem', borderRadius: '8px 0 0 0'}}>Name</th>
                    <th style={{background: '#cbcccc', color: '#1f2937', padding: '0.5rem 1rem', textAlign: 'center', fontWeight: 600, fontSize: '0.9rem', borderRadius: '0 8px 0 0', width: '120px'}}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {names.map((n, idx) => (
                    <tr key={n.name} style={{borderBottom: '1px solid #e5e7eb'}}>
                      <td style={{padding: '0.35rem 1rem', fontSize: '0.85rem', color: '#1a1a2e'}}>{n.name}</td>
                      <td style={{padding: '0.35rem 1rem', textAlign: 'center'}}>
                        {n.status === 'done' ? (
                          <span style={{display: 'inline-flex', alignItems: 'center', gap: '0.2rem', background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap'}}>✓ Done</span>
                        ) : (
                          <span style={{display: 'inline-flex', alignItems: 'center', gap: '0.2rem', background: '#fee2e2', color: '#991b1b', padding: '0.25rem 0.6rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap'}}>⏳ Waiting</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0'}}>No participants in this generation.</p>
            )}
          </div>

          <Link href={`/wishlist?name=${encodeURIComponent(userName)}`} className="btn btn-block" style={{marginTop: '1.5rem', maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto', display: 'block', textAlign: 'center', background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white'}}>🎁 My Wishlist</Link>
          <Link href="/" className="btn btn-glow btn-block" style={{marginTop: '1rem', maxWidth: '300px', marginLeft: 'auto', marginRight: 'auto', display: 'block', textAlign: 'center'}}>Done!</Link>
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
