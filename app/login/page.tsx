'use client'

import { useState } from 'react'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    // Simple admin check matching original app behavior
    if (email === 'sheeny' && password === 'sheeny123') {
      localStorage.setItem('santa_admin', '1')
      localStorage.setItem('santa_user_name', 'sheeny')
      window.location.href = '/dashboard'
      return
    }

    setError('Invalid credentials. Please try again.')
  }

  return (
    <>
      <Snowflakes />
      <Navbar />
      <div className="dashboard-container">
        <div className="container">
          <div className="form-card">
            <div className="auth-header">
              <span className="auth-icon">🎅</span>
              <h2>Welcome Back</h2>
              <p>Login to your account</p>
            </div>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-block">Login</button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
