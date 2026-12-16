'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'

export default function ConfirmPage() {
  const [name, setName] = useState('')
  const [gen, setGen] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    setName(params.get('name') || '')
    setGen(params.get('gen') || '')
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
              <h2 style={{fontFamily: "'Mountains of Christmas', cursive", fontSize: '2.5rem', color: 'var(--christmas-red)'}}>Step 3</h2>
              <p style={{color: '#000', marginTop: '0.5rem', fontWeight: 600}}>Confirm your Name</p>
            </div>
            <div className="auth-form" style={{paddingTop: 0}}>
              <p style={{fontSize: '1.8rem', fontWeight: 700, color: 'var(--text-dark)', textAlign: 'center', margin: '0 0 1rem 0'}}>
                Are you {name || '...'}?
              </p>
              <div style={{background: '#fef3c7', border: '1px solid #f59e0b', borderRadius: '12px', padding: '1rem 1.25rem', margin: '1.5rem 0', textAlign: 'center'}}>
                <p style={{color: '#92400e', fontSize: '1.1rem', fontWeight: 700, margin: 0}}>❗ REMEMBER ❗</p>
                <p style={{color: '#92400e', margin: '0.5rem 0 0 0'}}>This can only be done <strong>ONCE</strong>.</p>
                <p style={{color: '#92400e', margin: '0.25rem 0 0 0'}}>If you have confirmed your name, please proceed to the next step.</p>
              </div>
              <div style={{display: 'flex', gap: '1rem', marginTop: '2.5rem'}}>
                <Link href={`/step2?gen=${encodeURIComponent(gen)}`} className="btn" style={{flex: 1, textAlign: 'center', background: 'linear-gradient(135deg, #dc2626, #b91c1c)', color: 'white'}}>No, it&apos;s not me.</Link>
                <Link href={`/yey?name=${encodeURIComponent(name)}`} className="btn" style={{flex: 1, textAlign: 'center', background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white'}}>✓ Yes, I&apos;m {name || '...'}</Link>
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
