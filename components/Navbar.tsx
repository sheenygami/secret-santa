'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [isAdmin, setIsAdmin] = useState(false)
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const admin = localStorage.getItem('santa_admin')
    const name = localStorage.getItem('santa_user_name')
    if (admin === '1') setIsAdmin(true)
    if (name) setUserName(name)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('santa_admin')
    localStorage.removeItem('santa_user_name')
    window.location.href = '/'
  }

  return (
    <nav className="navbar">
      <div className="container">
        <Link href="/" className="logo">🎄 Secret Santa</Link>
        <div className="nav-links">
          {isAdmin ? (
            <>
              <span className="user-greeting">Ho Ho Ho, {userName}!</span>
              <Link href="/dashboard" className="btn btn-glass">Dashboard</Link>
              <Link href="/admin_names" className="btn btn-glass">Admin</Link>
              <Link href="/settings" className="btn btn-glass">Settings</Link>
              <button onClick={handleLogout} className="btn btn-glass">Logout</button>
            </>
          ) : (
            <Link href="/login" className="btn btn-glass">Login</Link>
          )}
        </div>
      </div>
    </nav>
  )
}
