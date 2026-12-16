'use client'

import { useEffect, useState } from 'react'
import Snowflakes from '@/components/Snowflakes'
import Navbar from '@/components/Navbar'
import {
  getParticipants, addParticipant as addParticipantDb, deleteParticipant as deleteParticipantDb, updateParticipant as updateParticipantDb,
  getFamilies, addFamily as addFamilyDb, deleteFamily as deleteFamilyDb,
  Participant, Family
} from '@/lib/db'

const GENERATIONS = [
  'Group 1: Baby Boomers + Gen X',
  'Group 2: Millenials + Gen Z',
  'Group 3: Gen Alpha'
]

const FAMILY_ORDER: Record<string, number> = {
  'Juanito Palanan': 1,
  'Gilda Adtoon': 2,
  'Remedioso Palanan': 3,
  'Pedro Cadiz': 4,
  'Belen Jandayan': 5,
  'Felipe Cadiz': 6,
  'Evangeline Arandilla': 7,
  'Perfecto Cadiz, Jr.': 8,
  'Grace Ravelo': 9
}

export default function DashboardPage() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [families, setFamilies] = useState<Family[]>([])
  const [isAdmin, setIsAdmin] = useState(false)
  const [message, setMessage] = useState('')
  const [msgType, setMsgType] = useState('')

  // Form states
  const [pName, setPName] = useState('')
  const [pFamily, setPFamily] = useState('')
  const [pGen, setPGen] = useState('')
  const [pCannot, setPCannot] = useState('')
  const [fName, setFName] = useState('')
  const [fOrder, setFOrder] = useState('')

  // Modal state
  const [modalOpen, setModalOpen] = useState(false)
  const [modalName, setModalName] = useState('')
  const [modalCannot, setModalCannot] = useState('')
  const [modalGen, setModalGen] = useState('')

  useEffect(() => {
    const admin = localStorage.getItem('santa_admin')
    if (admin !== '1') {
      window.location.href = '/login'
      return
    }
    setIsAdmin(true)
    loadData()
  }, [])

  const loadData = async () => {
    const [p, f] = await Promise.all([getParticipants(), getFamilies()])
    setParticipants(p)
    setFamilies(f)
  }

  const showMessage = (text: string, type: string) => {
    setMessage(text)
    setMsgType(type)
    setTimeout(() => { setMessage(''); setMsgType('') }, 3000)
  }

  const addParticipant = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!pName || !pFamily || !pGen) {
      showMessage('Please fill in all fields.', 'error')
      return
    }

    const existing = participants.find((p) => p.name === pName && p.generation === pGen)
    if (existing) {
      showMessage('Participant already exists in this group.', 'error')
      return
    }

    await addParticipantDb({ name: pName, family: pFamily, generation: pGen, cannot_draw: pCannot || null, cannot_draw_year: null })
    await loadData()
    setPName(''); setPFamily(''); setPGen(''); setPCannot('')
    showMessage('Participant added successfully!', 'success')
  }

  const deleteParticipant = async (id: number) => {
    if (!confirm('Delete this participant?')) return
    await deleteParticipantDb(id)
    await loadData()
    showMessage('Participant deleted.', 'success')
  }

  const addFamily = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!fName || !fOrder) {
      showMessage('Please enter family name and order.', 'error')
      return
    }
    await addFamilyDb({ name: fName, order_num: parseInt(fOrder) })
    await loadData()
    setFName(''); setFOrder('')
    showMessage('Family added!', 'success')
  }

  const deleteFamily = async (id: number) => {
    if (!confirm('Delete this family?')) return
    await deleteFamilyDb(id)
    await loadData()
    showMessage('Family deleted.', 'success')
  }

  const saveCannotDraw = async (target: string, value: string) => {
    const p = participants.find((pt) => pt.name === target)
    if (!p) return
    await updateParticipantDb(p.id, { cannot_draw: value || null })
    await loadData()
    setModalOpen(false)
    showMessage('Updated restriction.', 'success')
  }

  const openModal = (name: string, cannot: string, gen: string) => {
    setModalName(name)
    setModalCannot(cannot || '')
    setModalGen(gen)
    setModalOpen(true)
  }

  // Build table data
  const genData: Record<string, Record<string, Participant[]>> = {}
  participants.forEach((p) => {
    if (!p.generation || !p.family) return
    if (!genData[p.generation]) genData[p.generation] = {}
    if (!genData[p.generation][p.family]) genData[p.generation][p.family] = []
    genData[p.generation][p.family].push(p)
  })

  // Sort families
  Object.keys(genData).forEach((gen) => {
    const families = genData[gen]
    const sortedFamilies: Record<string, Participant[]> = {}
    Object.keys(families)
      .sort((a, b) => {
        const oa = FAMILY_ORDER[a] || 99
        const ob = FAMILY_ORDER[b] || 99
        return oa - ob
      })
      .forEach((k) => {
        sortedFamilies[k] = families[k]
      })
    genData[gen] = sortedFamilies
  })

  if (!isAdmin) return null

  // Get all names for cannot_draw dropdown (same generation)
  const modalGenNames = participants
    .filter((p) => p.generation === modalGen && p.name !== modalName)
    .map((p) => p.name)

  return (
    <>
      <Snowflakes />
      <Navbar />
      <div className="dashboard-container">
        <div className="container">
          <div className="dashboard-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem'}}>
            <h2>Exchange Gift Participants</h2>
          </div>

          {message && (
            <div className={`alert alert-${msgType}`} style={{position: 'fixed', top: '80px', right: '20px', zIndex: 1000, maxWidth: '300px'}}>{message}</div>
          )}

          <div className="dashboard-split">
            <div className="dashboard-form">
              <div className="form-card" style={{marginTop: '0.25rem'}}>
                <div className="auth-header">
                  <span className="auth-icon">💕</span>
                  <h2>Add Participants</h2>
                </div>
                <form onSubmit={addParticipant} className="auth-form">
                  <input type="hidden" value="add_participant" />
                  <div className="form-group">
                    <label style={{color: '#000000', display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem'}}>Enter Name</label>
                    <input type="text" value={pName} onChange={(e) => setPName(e.target.value)} placeholder="Participant's name..." required />
                  </div>
                  {families.length > 0 && (
                    <div className="form-group">
                      <label style={{color: '#000000', display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem'}}>Family</label>
                      <select value={pFamily} onChange={(e) => setPFamily(e.target.value)} required>
                        <option value="" disabled>Select a family...</option>
                        {families.map((f) => (
                          <option key={f.id} value={f.name}>{f.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                  <div className="form-group">
                    <label style={{color: '#000000', display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.35rem'}}>Group</label>
                    <select value={pGen} onChange={(e) => setPGen(e.target.value)} required>
                      <option value="" disabled>Select a group...</option>
                      {GENERATIONS.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <hr style={{border: 'none', borderTop: '1px solid #e5e7eb', margin: '0.75rem 0'}} />
                  <label style={{fontSize: '0.85rem', fontWeight: 600, color: '#374151', display: 'block', marginBottom: '0.35rem'}}>This person cannot draw:</label>
                  <select value={pCannot} onChange={(e) => setPCannot(e.target.value)}>
                    <option value="" disabled>Select a name...</option>
                    {participants.map((n) => (
                      <option key={n.id} value={n.name}>{n.name}</option>
                    ))}
                  </select>
                  <button type="submit" className="btn btn-glow btn-block" style={{marginTop: '1rem'}}>➕ Add Name</button>
                </form>
              </div>
            </div>

            <div className="dashboard-table">
              {participants.length > 0 ? (
                <div className="participants-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        {GENERATIONS.map((gen) => (
                          <th key={gen}>{gen}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {GENERATIONS.map((gen) => (
                          <td key={gen}>
                            {genData[gen] ? (
                              Object.keys(genData[gen]).map((fam) => (
                                <div key={fam} style={{marginBottom: '0.5rem'}}>
                                  <div style={{fontSize: '0.75rem', fontWeight: 600, color: 'var(--christmas-red)', marginBottom: '0.15rem'}}>{fam}</div>
                                  {genData[gen][fam].map((entry) => (
                                    <span key={entry.id} className="name-tag">
                                      <span style={{cursor: 'pointer'}} onClick={() => openModal(entry.name, entry.cannot_draw || '', entry.generation || '')}>{entry.name}</span>
                                      <button onClick={() => deleteParticipant(entry.id)} style={{color: '#dc2626', background: 'none', border: 'none', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', marginLeft: '0.15rem'}}>×</button>
                                    </span>
                                  ))}
                                </div>
                              ))
                            ) : (
                              <span style={{color: '#d1d5db'}}>—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">🎁</div>
                  <p style={{color: 'var(--text-muted)', marginTop: '1rem'}}>No participants added yet.</p>
                </div>
              )}

              <div style={{background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(10px)', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-soft)', marginTop: '1.5rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
                  <h3 style={{fontFamily: 'var(--font-display)', color: 'var(--christmas-red)', margin: 0, fontSize: '1.3rem'}}>🏠 Families</h3>
                  <button onClick={() => {
                    const name = prompt('Family name:')
                    const order = prompt('Order number:')
                    if (name && order) {
                      setFName(name); setFOrder(order)
                      addFamily({preventDefault: () => {}} as any)
                    }
                  }} style={{background: '#16a34a', color: 'white', border: 'none', borderRadius: '50%', width: '28px', height: '28px', fontSize: '1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1}}>+</button>
                </div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: '0.5rem'}}>
                  {families.length > 0 ? families.map((f) => (
                    <span key={f.id} style={{display: 'inline-flex', alignItems: 'center', gap: '0.35rem', background: '#f3f4f6', padding: '0.35rem 0.5rem 0.35rem 0.75rem', borderRadius: '50px', fontSize: '0.85rem', color: '#1a1a2e', fontWeight: 500}}>
                      {f.name}
                      <button onClick={() => deleteFamily(f.id)} style={{color: '#dc2626', background: 'none', border: 'none', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer', lineHeight: 1}}>×</button>
                    </span>
                  )) : (
                    <p style={{color: '#6b7280', fontSize: '0.85rem', margin: 0}}>No family added.</p>
                  )}
                </div>

                <form onSubmit={addFamily} style={{marginTop: '1rem'}}>
                  <div style={{display: 'flex', gap: '0.5rem'}}>
                    <input type="text" value={fName} onChange={(e) => setFName(e.target.value)} placeholder="Family name..." required style={{flex: 1, padding: '0.5rem', borderRadius: '8px', border: '1px solid #e5e7eb'}} />
                    <input type="number" value={fOrder} onChange={(e) => setFOrder(e.target.value)} placeholder="Order" required style={{width: '80px', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e5e7eb'}} />
                    <button type="submit" className="btn btn-primary" style={{padding: '0.5rem 1rem'}}>Add</button>
                  </div>
                </form>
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

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay active">
          <div className="modal-content">
            <button onClick={() => setModalOpen(false)} style={{position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280', lineHeight: 1}}>×</button>
            <h3 style={{fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--christmas-red)', margin: '0 0 1rem 0'}}>{modalName}</h3>
            <div style={{borderTop: '1px solid #e5e7eb', paddingTop: '1rem'}}>
              <p style={{fontSize: '0.9rem', fontWeight: 600, color: '#374151', margin: '0 0 0.5rem 0'}}>This person cannot draw:</p>
              <p style={{fontSize: '1rem', color: '#991b1b', fontWeight: 500, margin: 0}}>{modalCannot || 'None'}</p>
            </div>
            <div style={{marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb'}}>
              <label style={{display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#374151', marginBottom: '0.35rem'}}>Set restriction:</label>
              <select
                onChange={(e) => saveCannotDraw(modalName, e.target.value)}
                defaultValue=""
                style={{width: '100%', padding: '0.5rem', borderRadius: '8px', border: '1px solid #e5e7eb'}}
              >
                <option value="">None (clear restriction)</option>
                {modalGenNames.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
