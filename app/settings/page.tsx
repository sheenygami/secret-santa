'use client'

import { useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'
import { resetAll, hasSupabase } from '@/lib/db'

export default function SettingsPage() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleReset() {
    if (!confirm('Are you sure? This will reset all draw data and restrictions.')) return
    setBusy(true)
    try {
      await resetAll()
      setStatus('All data and restrictions have been reset.')
    } catch {
      setStatus('Reset failed. Please try again.')
    }
    setBusy(false)
  }

  return (
    <>
      <Snowflakes />
      <Navbar />
      <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="container">
          <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <Link href="/dashboard" style={{display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: '#ffffff', textDecoration: 'none', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem'}}>← Back to Dashboard</Link>

            {status && <div className="alert alert-success" style={{marginBottom: '1rem'}}>{status}</div>}

            {/* Conditions */}
            <div className="form-card" style={{marginBottom: '1.5rem'}}>
              <h2 style={{color: '#991b1b', marginTop: 0, marginBottom: '1rem', fontSize: '1.25rem'}}>📋 Conditions</h2>
              <ul style={{margin: 0, paddingLeft: '1.2rem', color: '#374151', fontSize: '0.85rem', lineHeight: 1.8}}>
                <li><strong>Same Group Only</strong> — giftee must be from the same group</li>
                <li><strong>No Self-Draw</strong> — cannot assign yourself</li>
                <li><strong>No Restricted Draw</strong> — cannot draw the person set in Cannot Draw</li>
                <li><strong>No Duplicate Giftee</strong> — each person can only be assigned once</li>
                <li><strong>One Draw Per Person</strong> — each person draws exactly once</li>
                <li><strong>Persistence</strong> — assignments are saved in the database</li>
              </ul>
            </div>

            {/* Storage status */}
            <div className="form-card" style={{marginBottom: '1.5rem'}}>
              <h2 style={{color: '#991b1b', marginTop: 0, marginBottom: '1rem', fontSize: '1.25rem'}}>💾 Storage</h2>
              <div style={{display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f3f4f6', fontSize: '0.9rem'}}>
                <span style={{fontWeight: 600, color: '#6b7280'}}>Backend</span>
                <span style={{color: '#111827'}}>{hasSupabase ? 'Supabase (connected)' : 'Local browser storage'}</span>
              </div>
            </div>

            {/* Danger zone */}
            <div className="form-card" style={{border: '2px solid #fecaca', background: '#fef2f2'}}>
              <h2 style={{color: '#dc2626', marginTop: 0, marginBottom: '1rem', fontSize: '1.25rem'}}>⚠️ Danger Zone</h2>
              <p style={{color: '#6b7280', marginBottom: '1rem', fontSize: '0.9rem'}}>
                Resetting will clear all draw selections, assignments, and cannot_draw restrictions. This action cannot be undone.
              </p>
              <button onClick={handleReset} disabled={busy} className="btn" style={{background: 'linear-gradient(135deg, #dc2626, #b91c1c)', color: 'white'}}>
                {busy ? 'Resetting...' : '🔄 Reset All Data'}
              </button>
            </div>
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
