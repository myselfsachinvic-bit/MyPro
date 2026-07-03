import React, { useEffect, useState } from 'react'
import { listHairStyles } from '../api/hairstyles'

const CATEGORIES = ['all', 'men', 'women', 'unisex']

export default function HairStyleGallery() {
  const [styles, setStyles] = useState([])
  const [category, setCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    listHairStyles(category === 'all' ? undefined : category)
      .then(setStyles)
      .finally(() => setLoading(false))
  }, [category])

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div className="eyebrow">Gallery</div>
      <h1>Pick a style</h1>
      <p style={{ color: 'var(--muted)', maxWidth: 560 }}>
        Browse the catalog, then try any style on your own face with the camera before you book.
      </p>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            className={category === c ? 'btn btn-primary' : 'btn btn-outline'}
            onClick={() => setCategory(c)}
          >
            {c[0].toUpperCase() + c.slice(1)}
          </button>
        ))}
      </div>

      {loading && <p style={{ color: 'var(--muted)', marginTop: '1.5rem' }}>Loading styles…</p>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '2rem' }}>
        {styles.map((s) => (
          <div key={s.id} className="card">
            <div style={{
              aspectRatio: '4 / 5', background: 'var(--charcoal)', borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: '0.8rem'
            }}>
              preview image
            </div>
            <h3 style={{ marginTop: '0.8rem' }}>{s.name}</h3>
            <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{s.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.8rem' }}>
              <span style={{ color: 'var(--amber)', fontWeight: 600 }}>from ${s.basePrice}</span>
              <button className="btn btn-outline" disabled title="Coming in the next build phase">
                Try it on
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
