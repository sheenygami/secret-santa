'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'
import { getParticipants, addParticipant, updateParticipant, deleteParticipant, Participant } from '@/lib/db'

export default function AdminNamesPage() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [name, setName] = useState('')
  const [editId, setEditId] = useState(0)
  const [message, setMessage] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  async function load() {
    setParticipants(await getParticipants())
    setLoading(false)
  }

  useEffect(() => {
    const admin = localStorage.getItem('santa_admin')
    if (admin !== '1') {
      window.location.href = '/login'
      return
    }
    setIsAdmin(true)
    load()
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    if (editId > 0) {
      await updateParticipant(editId, { name: name.trim() })
      setMessage('Name updated successfully!')
    } else {
      await addParticipant({ name: name.trim(), family: null, generation: null, cannot_draw: null, cannot_draw_year: null })
      setMessage('Name added successfully!')
    }
    setName('')
    setEditId(0)
    await load()
    setTimeout(() => setMessage(''), 3000)
  }

  async function handleDelete(id: number) {
    if (!confirm('Delete this name?')) return
    await deleteParticipant(id)
    await load()
    setMessage('Name deleted.')
    setTimeout(() => setMessage(''), 3000)
  }

  function startEdit(p: Participant) {
    setEditId(p.id)
    setName(p.name)
  }

  if (!isAdmin) return null

  return (
    <>
      <Snowflakes />
      <Navbar />
      <div className="dashboard-page">
      <div className="dashboard-container">
        <div className="container">
          <div className="form-card">
            <div className="auth-header">
              <span className="auth-icon">👤</span>
              <h2 style={{fontFamily: "'Mountains of Christmas', cursive", color: 'var(--christmas-red)'}}>Manage Names</h2>
              <p>Add, edit, or remove participants</p>
            </div>
            {message && <div className="alert alert-success">{message}</div>}

            <form onSubmit={handleSubmit} className="auth-form" style={{display: 'flex', gap: '0.75rem', marginBottom: '1.5rem'}}>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter name..." required style={{flex: 1, padding: '0.75rem 1rem', border: '2px solid #e5e7eb', borderRadius: '10px', fontFamily: 'var(--font-body)', fontSize: '1rem'}} />
              <button type="submit" className="btn btn-primary">{editId > 0 ? 'Update' : 'Add Name'}</button>
              {editId > 0 && (
                <button type="button" className="btn btn-glass" onClick={() => { setEditId(0); setName('') }}>Cancel</button>
              )}
            </form>

            {loading ? (
              <p style={{textAlign: 'center'}}>Loading...</p>
            ) : participants.length > 0 ? (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Group</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((p) => (
                    <tr key={p.id}>
                      <td>{p.id}</td>
                      <td>{p.name}</td>
                      <td style={{fontSize: '0.8rem', color: '#6b7280'}}>{p.generation || '—'}</td>
                      <td>
                        <div className="admin-actions">
                          <button onClick={() => startEdit(p)} className="btn-edit" style={{border: 'none', cursor: 'pointer'}}>Edit</button>
                          <button onClick={() => handleDelete(p.id)} className="btn-delete" style={{border: 'none', cursor: 'pointer'}}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p style={{textAlign: 'center', color: 'var(--text-muted)', padding: '2rem 0'}}>No names added yet. Add your first participant above.</p>
            )}

            <Link href="/dashboard" className="btn btn-glass btn-block" style={{marginTop: '1.5rem'}}>← Back to Dashboard</Link>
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
