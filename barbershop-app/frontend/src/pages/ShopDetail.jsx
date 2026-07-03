import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { listOfferings } from '../api/shops'
import { bookAppointment } from '../api/appointments'
import { useAuth } from '../context/AuthContext'

export default function ShopDetail() {
  const { shopId } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [offerings, setOfferings] = useState([])
  const [booking, setBooking] = useState(null)
  const [confirmation, setConfirmation] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    listOfferings(shopId).then(setOfferings)
  }, [shopId])

  const book = async (offeringId) => {
    if (!user) return navigate('/login')
    setBooking(offeringId)
    setError('')
    try {
      const appt = await bookAppointment({ shopId: Number(shopId), offeringId })
      setConfirmation(appt)
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not book appointment')
    } finally {
      setBooking(null)
    }
  }

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem', maxWidth: 700 }}>
      <div className="eyebrow">Services</div>
      <h1>Choose your service</h1>

      {confirmation && (
        <div className="card" style={{ marginTop: '1.5rem', borderColor: 'var(--success)' }}>
          <h3 style={{ color: 'var(--success)' }}>Booked!</h3>
          <p style={{ color: 'var(--muted)' }}>
            {confirmation.hairStyleName} — estimated wait {confirmation.estimatedWaitMins} min, ${confirmation.priceAtBooking}
          </p>
        </div>
      )}
      {error && <p style={{ color: 'var(--danger)', marginTop: '1rem' }}>{error}</p>}

      <div style={{ display: 'grid', gap: '1rem', marginTop: '2rem' }}>
        {offerings.map((o) => (
          <div key={o.offeringId} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3>{o.hairStyleName}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{o.durationMins} min</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--amber)' }}>${o.price}</div>
              <button className="btn btn-primary" style={{ marginTop: '0.4rem' }}
                onClick={() => book(o.offeringId)} disabled={booking === o.offeringId}>
                {booking === o.offeringId ? 'Booking…' : 'Book'}
              </button>
            </div>
          </div>
        ))}
        {offerings.length === 0 && <p style={{ color: 'var(--muted)' }}>This shop hasn't added services yet.</p>}
      </div>
    </div>
  )
}
