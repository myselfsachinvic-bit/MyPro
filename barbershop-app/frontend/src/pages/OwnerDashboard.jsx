import React, { useEffect, useState } from 'react'
import { myShops, createShop, listOfferings, addOffering } from '../api/shops'
import { listHairStyles } from '../api/hairstyles'
import { shopQueue, updateAppointmentStatus } from '../api/appointments'

export default function OwnerDashboard() {
  const [shops, setShops] = useState([])
  const [activeShop, setActiveShop] = useState(null)
  const [offerings, setOfferings] = useState([])
  const [queue, setQueue] = useState([])
  const [styles, setStyles] = useState([])
  const [showNewShop, setShowNewShop] = useState(false)

  const loadShops = () => myShops().then((s) => {
    setShops(s)
    if (s.length && !activeShop) setActiveShop(s[0])
  })

  useEffect(() => { loadShops(); listHairStyles().then(setStyles) }, [])

  useEffect(() => {
    if (!activeShop) return
    listOfferings(activeShop.id).then(setOfferings)
    shopQueue(activeShop.id).then(setQueue)
  }, [activeShop])

  const refreshQueue = () => activeShop && shopQueue(activeShop.id).then(setQueue)

  const advance = async (id, status) => {
    await updateAppointmentStatus(id, status)
    refreshQueue()
  }

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div className="eyebrow">Owner dashboard</div>
          <h1>{activeShop ? activeShop.name : 'Your shops'}</h1>
        </div>
        <button className="btn btn-outline" onClick={() => setShowNewShop(!showNewShop)}>
          {showNewShop ? 'Cancel' : '+ New shop'}
        </button>
      </div>

      {shops.length > 1 && (
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
          {shops.map((s) => (
            <button key={s.id} className={activeShop?.id === s.id ? 'btn btn-primary' : 'btn btn-outline'}
              onClick={() => setActiveShop(s)}>{s.name}</button>
          ))}
        </div>
      )}

      {showNewShop && (
        <NewShopForm onCreated={(shop) => { setShops([...shops, shop]); setActiveShop(shop); setShowNewShop(false) }} />
      )}

      {!showNewShop && shops.length === 0 && (
        <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>
          You haven't added a shop yet. Click "+ New shop" to get started.
        </p>
      )}

      {activeShop && !showNewShop && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem', marginTop: '2.5rem' }}>
          <section>
            <h3>Live queue</h3>
            <div style={{ display: 'grid', gap: '0.8rem', marginTop: '1rem' }}>
              {queue.length === 0 && <p style={{ color: 'var(--muted)' }}>No one waiting right now.</p>}
              {queue.map((a) => (
                <div key={a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{a.hairStyleName}</strong>
                    <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>~{a.estimatedWaitMins} min wait · ${a.priceAtBooking}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem' }}>
                    {a.status === 'PENDING' && (
                      <button className="btn btn-outline" onClick={() => advance(a.id, 'CONFIRMED')}>Confirm</button>
                    )}
                    {a.status === 'CONFIRMED' && (
                      <button className="btn btn-outline" onClick={() => advance(a.id, 'IN_PROGRESS')}>Start</button>
                    )}
                    {a.status === 'IN_PROGRESS' && (
                      <button className="btn btn-primary" onClick={() => advance(a.id, 'DONE')}>Done</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3>Services & pricing</h3>
            <div style={{ display: 'grid', gap: '0.6rem', marginTop: '1rem' }}>
              {offerings.map((o) => (
                <div key={o.offeringId} className="card" style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>{o.hairStyleName}</span>
                  <span style={{ color: 'var(--amber)' }}>${o.price} · {o.durationMins}m</span>
                </div>
              ))}
            </div>

            <AddOfferingForm
              styles={styles}
              shopId={activeShop.id}
              onAdded={(o) => setOfferings([...offerings, o])}
            />
          </section>
        </div>
      )}
    </div>
  )
}

function NewShopForm({ onCreated }) {
  const [form, setForm] = useState({ name: '', address: '', avgServiceTimeMins: 30, openTime: '09:00', closeTime: '20:00' })
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const shop = await createShop(form)
      onCreated(shop)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="card" style={{ marginTop: '1.5rem', display: 'grid', gap: '0.8rem', maxWidth: 420 }}>
      <div>
        <label>Shop name</label>
        <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label>Address</label>
        <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
      </div>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <div style={{ flex: 1 }}>
          <label>Open</label>
          <input value={form.openTime} onChange={(e) => setForm({ ...form, openTime: e.target.value })} />
        </div>
        <div style={{ flex: 1 }}>
          <label>Close</label>
          <input value={form.closeTime} onChange={(e) => setForm({ ...form, closeTime: e.target.value })} />
        </div>
      </div>
      <button className="btn btn-primary" disabled={busy}>{busy ? 'Creating…' : 'Create shop'}</button>
    </form>
  )
}

function AddOfferingForm({ styles, shopId, onAdded }) {
  const [hairStyleId, setHairStyleId] = useState('')
  const [price, setPrice] = useState('')
  const [durationMins, setDurationMins] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!hairStyleId) return
    setBusy(true)
    try {
      const o = await addOffering(shopId, { hairStyleId: Number(hairStyleId), price: Number(price), durationMins: Number(durationMins) })
      onAdded(o)
      setHairStyleId(''); setPrice(''); setDurationMins('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="card" style={{ marginTop: '1rem', display: 'grid', gap: '0.6rem' }}>
      <label>Add a service</label>
      <select value={hairStyleId} onChange={(e) => setHairStyleId(e.target.value)} required>
        <option value="">Choose a style…</option>
        {styles.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <div style={{ display: 'flex', gap: '0.6rem' }}>
        <input placeholder="Price ($)" type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
        <input placeholder="Duration (min)" type="number" value={durationMins} onChange={(e) => setDurationMins(e.target.value)} required />
      </div>
      <button className="btn btn-outline" disabled={busy}>{busy ? 'Adding…' : 'Add service'}</button>
    </form>
  )
}
