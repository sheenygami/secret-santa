'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import { getParticipants, getAssignments } from '@/lib/db'

export default function Step2Page() {
  const [gen, setGen] = useState('')
  const [names, setNames] = useState<string[]>([])
  const [totalGen, setTotalGen] = useState(0)
  const [selectedName, setSelectedName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const g = params.get('gen') || ''
    setGen(g)

    async function load() {
      const [parts, assignments] = await Promise.all([getParticipants(), getAssignments()])
      const groupParts = parts.filter((p) => p.generation === g)
      setTotalGen(groupParts.length)
      // Names that already drew (have an assignment) are removed from the list
      const drawn = new Set(
        assignments.filter((a) => a.generation === g).map((a) => a.drawer_name)
      )
      const genNames = groupParts.filter((p) => !drawn.has(p.name)).map((p) => p.name)
      setNames(genNames)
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
          <div className="form-card">
            <div className="auth-header" style={{paddingBottom: '0.5rem'}}>
              <span className="auth-icon">🎄</span>
              <h2 style={{fontFamily: "'Mountains of Christmas', cursive", fontSize: '2.5rem', color: 'var(--christmas-red)'}}>Step 2</h2>
              <p style={{color: '#000', marginTop: '0.5rem', fontWeight: 600}}>Select your Name</p>
            </div>
            <div className="auth-form" style={{paddingTop: 0}}>
              {loading ? (
                <p>Loading...</p>
              ) : totalGen === 0 ? (
                <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>No participants in this group yet. Contact admin to add names.</p>
              ) : names.length === 0 ? (
                <p style={{textAlign: 'center', color: 'var(--text-muted)'}}>Everyone in this group has already drawn! 🎄</p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    if (selectedName) {
                      window.location.href = `/confirm?name=${encodeURIComponent(selectedName)}&gen=${encodeURIComponent(gen)}`
                    }
                  }}
                >
                  <div style={{marginBottom: '1.5rem'}}>
                    <select
                      value={selectedName}
                      onChange={(e) => setSelectedName(e.target.value)}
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
                      <option value="" disabled>Select Your Name...</option>
                      {names.map((n) => (
                        <option key={n} value={n}>{n}</option>
                      ))}
                    </select>
                  </div>
                  <div style={{display: 'flex', gap: '1rem', marginTop: '2.5rem'}}>
                    <Link href="/choose" className="btn" style={{flex: 1, textAlign: 'center', background: 'linear-gradient(135deg, #dc2626, #b91c1c)', color: 'white'}}>Back</Link>
                    <button type="submit" className="btn" style={{flex: 1, textAlign: 'center', background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white'}}>✓ Continue</button>
                  </div>
                </form>
              )}
            </div>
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
