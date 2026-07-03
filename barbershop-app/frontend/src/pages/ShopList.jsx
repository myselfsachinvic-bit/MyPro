import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listShops } from '../api/shops'

export default function ShopList() {
  const [shops, setShops] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listShops().then(setShops).finally(() => setLoading(false))
  }, [])

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="eyebrow">Nearby</div>
      <h1>Find a shop</h1>

      {loading && <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>Loading shops…</p>}
      {!loading && shops.length === 0 && (
        <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>No shops yet — check back soon.</p>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem', marginTop: '2rem' }}>
        {shops.map((shop) => (
          <Link key={shop.id} to={`/shops/${shop.id}`} className="card" style={{ textDecoration: 'none', display: 'block' }}>
            <h3>{shop.name}</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem', margin: '0.4rem 0' }}>{shop.address}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
              <span className="badge badge-pending">
                {shop.currentQueueLength} in queue
              </span>
              <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                ~{shop.avgServiceTimeMins} min/cut
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
