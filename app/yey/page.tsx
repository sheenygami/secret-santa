'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import { getParticipants, getAssignments, addAssignment, updateParticipant } from '@/lib/db'

export default function YeyPage() {
  const [name, setName] = useState('')
  const [giftee, setGiftee] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const n = params.get('name') || ''
    setName(n)

    if (!n) {
      setError('Please select a name first.')
      return
    }

    async function load() {
      const parts = await getParticipants()
      const assignments = await getAssignments()

      const participant = parts.find((p) => p.name === n)
      if (!participant || !participant.generation) {
        setError('Could not find your generation group.')
        return
      }

      const gen = participant.generation

      const existing = assignments.find((a) => a.drawer_name === n && a.generation === gen)
      if (existing) {
        setGiftee(existing.giftee_name)
        // Reflect the assigned giftee in the "cannot draw" field so it shows on the dashboard
        if (participant.cannot_draw !== existing.giftee_name) {
          await updateParticipant(participant.id, { cannot_draw: existing.giftee_name, cannot_draw_year: new Date().getFullYear() })
        }
        return
      }

      const genParts = parts.filter((p) => p.generation === gen)
      const genNames = genParts.map((p) => p.name)
      const familyOf = new Map(genParts.map((p) => [p.name, p.family || '']))
      const used = assignments.filter((a) => a.generation === gen).map((a) => a.giftee_name)
      const cannotDraw = participant.cannot_draw || ''
      const myFamily = participant.family || ''

      const candidates = genNames.filter((c) => {
        if (c === n) return false
        if (c === cannotDraw) return false
        if (used.includes(c)) return false
        // Restriction: names in the same family cannot draw each other
        if (myFamily && familyOf.get(c) === myFamily) return false
        return true
      })

      if (candidates.length === 0) {
        setError('No available giftees for you. Everyone left is either already taken, restricted, or in your own family.')
        return
      }

      const chosen = candidates[Math.floor(Math.random() * candidates.length)]
      setGiftee(chosen)
      await addAssignment({ drawer_name: n, giftee_name: chosen, generation: gen })
      // Save the assigned giftee into "cannot draw" so it appears on the dashboard
      await updateParticipant(participant.id, { cannot_draw: chosen, cannot_draw_year: new Date().getFullYear() })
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
            <div className="auth-header">
              <span className="auth-icon">🎄</span>
              <h2 style={{fontFamily: "'Mountains of Christmas', cursive", fontSize: '2.5rem', color: 'var(--christmas-red)'}}>Yey!</h2>
            </div>
            <div className="auth-form" style={{paddingTop: 0, textAlign: 'center'}}>
              {error ? (
                <div style={{background: '#fee2e2', border: '2px solid #ef4444', borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem'}}>
                  <p style={{color: '#991b1b', margin: 0, fontWeight: 600}}>{error}</p>
                </div>
              ) : giftee ? (
                <>
                  <div style={{background: '#d1fae5', border: '2px solid #16a34a', borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem'}}>
                    <p style={{color: '#000', margin: 0}}>{name}, you are the Secret Santa for</p>
                    <p style={{fontSize: '2rem', fontWeight: 700, color: '#065f46', margin: '0.25rem 0 0 0'}}>{giftee}</p>
                  </div>
                  <div style={{background: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '1rem', textAlign: 'center'}}>
                    <p style={{color: '#92400e', fontSize: '1.1rem', fontWeight: 700, margin: 0}}>❗ IMPORTANT ❗</p>
                    <p style={{color: '#92400e', margin: '0.5rem 0 0 0'}}>Please remember your giftee&apos;s name.</p>
                    <p style={{color: '#92400e', margin: '0.25rem 0 0 0'}}><strong>List the name</strong> down or take a <strong>screenshot</strong>.</p>
                  </div>
                </>
              ) : (
                <p style={{color: '#92400e'}}>Loading...</p>
              )}
              <Link href={`/names?name=${encodeURIComponent(name)}`} className="btn btn-glow btn-block">Done</Link>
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
