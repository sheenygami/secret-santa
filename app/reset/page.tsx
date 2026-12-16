'use client'

import { useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'
import { resetAll } from '@/lib/db'

export default function ResetPage() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const handleReset = async () => {
    if (!confirm('Are you sure? This will clear ALL assignments and restrictions.')) return
    setBusy(true)
    try {
      await resetAll()
      setStatus('Reset successful! All selections, assignments, and restrictions have been cleared.')
    } catch (e: any) {
      setStatus('Reset failed: ' + (e?.message || 'Please try again.'))
    }
    setBusy(false)
  }

  return (
    <>
      <Snowflakes />
      <Navbar />
      <div className="dashboard-container">
        <div className="container">
          <div className="form-card" style={{maxWidth: '500px', textAlign: 'center'}}>
            <div className="auth-header">
              <span className="auth-icon">🔄</span>
              <h2>Reset Secret Santa</h2>
              <p>Clear all assignments and restrictions</p>
            </div>
            {status && <div className="alert alert-info">{status}</div>}
            <p style={{color: '#92400e', marginBottom: '1.5rem', fontSize: '0.9rem'}}>
              This will remove all Secret Santa assignments and clear the &quot;cannot draw&quot; restrictions.
              Participants will remain in the database.
            </p>
            <button onClick={handleReset} disabled={busy} className="btn btn-block" style={{background: 'linear-gradient(135deg, #dc2626, #b91c1c)', color: 'white'}}>
              {busy ? 'Resetting...' : '🔄 Reset All'}
            </button>
            <Link href="/dashboard" className="btn btn-glass btn-block" style={{marginTop: '1rem'}}>Cancel</Link>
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
