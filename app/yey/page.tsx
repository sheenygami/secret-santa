'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'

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

    // Check if already assigned
    const assigned = localStorage.getItem('santa_assignment_' + n)
    if (assigned) {
      setGiftee(assigned)
      return
    }

    // Get generation for this name
    const gen = localStorage.getItem('santa_name_gen_' + n)
    if (!gen) {
      setError('Could not find your generation group.')
      return
    }

    // Get all names in this generation
    const namesJson = localStorage.getItem('santa_names_' + gen)
    if (!namesJson) {
      setError('No participants found.')
      return
    }

    const allNames: string[] = JSON.parse(namesJson)

    // Get used giftees
    const usedJson = localStorage.getItem('santa_used_giftees_' + gen) || '[]'
    const used: string[] = JSON.parse(usedJson)

    // Get cannot_draw for this person
    const cannotDraw = localStorage.getItem('santa_cannot_' + n) || ''

    // Filter candidates
    const candidates = allNames.filter((c: string) => {
      if (c === n) return false
      if (c === cannotDraw) return false
      if (used.includes(c)) return false
      return true
    })

    if (candidates.length === 0) {
      setError('No available giftees in your generation. All names may already be assigned.')
      return
    }

    // Pick random
    const chosen = candidates[Math.floor(Math.random() * candidates.length)]
    setGiftee(chosen)

    // Save assignment
    localStorage.setItem('santa_assignment_' + n, chosen)
    used.push(chosen)
    localStorage.setItem('santa_used_giftees_' + gen, JSON.stringify(used))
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
                  <div style={{background: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '1.5rem', textAlign: 'center'}}>
                    <p style={{color: '#92400e', fontSize: '1.1rem', fontWeight: 700, margin: 0}}>❗ IMPORTANT ❗</p>
                    <p style={{color: '#92400e', margin: '0.5rem 0 0 0'}}>Please remember your giftee&apos;s name.</p>
                    <p style={{color: '#92400e', margin: '0.25rem 0 0 0'}}><strong>List the name</strong> down or take a <strong>screenshot</strong>.</p>
                  </div>
                </>
              ) : (
                <p style={{color: '#92400e'}}>Loading...</p>
              )}
              <Link href="/" className="btn btn-glow btn-block">Done</Link>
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
