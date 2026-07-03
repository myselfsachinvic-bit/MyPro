import React, { useEffect, useState } from 'react'
import { myAppointments } from '../api/appointments'

const badgeClass = {
  PENDING: 'badge-pending',
  CONFIRMED: 'badge-confirmed',
  IN_PROGRESS: 'badge-progress',
  DONE: 'badge-done',
  CANCELLED: 'badge-cancelled',
  NO_SHOW: 'badge-cancelled',
}

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    myAppointments().then(setAppointments).finally(() => setLoading(false))
  }, [])

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem', maxWidth: 700 }}>
      <h1>My appointments</h1>

      {loading && <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>Loading…</p>}
      {!loading && appointments.length === 0 && (
        <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>No appointments yet.</p>
      )}

      <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
        {appointments.map((a) => (
          <div key={a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3>{a.hairStyleName}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{a.shopName}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className={`badge ${badgeClass[a.status]}`}>{a.status.replace('_', ' ')}</span>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '0.4rem' }}>
                ~{a.estimatedWaitMins} min wait · ${a.priceAtBooking}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
