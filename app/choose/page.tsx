'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import { getParticipants } from '@/lib/db'

export default function ChoosePage() {
  const [generation, setGeneration] = useState('')
  const [availableGens, setAvailableGens] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  const generations = [
    'Group 1: Baby Boomers + Gen X',
    'Group 2: Millenials + Gen Z',
    'Group 3: Gen Alpha'
  ]

  useEffect(() => {
    async function load() {
      const parts = await getParticipants()
      const gensWithParticipants = new Set(parts.map((p) => p.generation).filter(Boolean))
      setAvailableGens(Array.from(gensWithParticipants) as string[])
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
          <div style={{maxWidth: '600px', margin: '0 auto', textAlign: 'left', marginBottom: '1rem'}}>
            <Link href="/" style={{color: '#ffffff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', padding: '0.5rem 0'}}>← Go Back</Link>
          </div>
          <div className="form-card">
            <div className="auth-header">
              <h1 style={{fontFamily: "'Mountains of Christmas', cursive", fontSize: '2.5rem', color: 'var(--christmas-red)', marginBottom: '0.5rem'}}>Step 1</h1>
              <p style={{textAlign: 'center', fontWeight: 600, color: '#000', marginBottom: '0.25rem'}}>Please select your group below</p>
            </div>
            {loading ? (
              <p style={{textAlign: 'center'}}>Loading groups...</p>
            ) : availableGens.length === 0 ? (
              <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>No groups have participants yet. Contact admin to add names.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (generation) {
                    window.location.href = `/step2?gen=${encodeURIComponent(generation)}`
                  }
                }}
                className="auth-form"
              >
                <div style={{marginBottom: '2.5rem'}}>
                  <label style={{display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem'}}>Select your Group</label>
                  <select
                    value={generation}
                    onChange={(e) => setGeneration(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.875rem 2.5rem 0.875rem 1rem',
                      border: '2px solid #e5e7eb',
                      borderRadius: '12px',
                      fontFamily: 'var(--font-body)',
                      fontSize: '1rem',
                      background: '#fff',
                      cursor: 'pointer',
                      appearance: 'none',
                      WebkitAppearance: 'none',
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 1rem center',
                      backgroundSize: '1.2rem'
                    }}
                  >
                    <option value="" disabled>Select Group...</option>
                    {generations.map((gen) => (
                      <option key={gen} value={gen} disabled={!availableGens.includes(gen)}>
                        {gen} {!availableGens.includes(gen) ? '(No participants yet)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <button type="submit" className="btn btn-block" style={{background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white'}}>Next</button>
              </form>
            )}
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
