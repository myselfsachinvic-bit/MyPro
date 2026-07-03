import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div className="eyebrow">No more guessing the wait</div>
      <h1 style={{ fontSize: '4.2rem', maxWidth: 700, marginTop: '0.5rem' }}>
        Book your cut. <span style={{ color: 'var(--amber)' }}>See the price.</span> Skip the line.
      </h1>
      <p style={{ maxWidth: 560, color: 'var(--muted)', fontSize: '1.05rem', marginTop: '1rem', lineHeight: 1.6 }}>
        Browse real wait times and prices at shops near you, try on a style before you commit
        using live AI preview, then walk in right when your seat's ready.
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
        <Link to="/shops" className="btn btn-primary" style={{ textDecoration: 'none' }}>Find a shop</Link>
        <Link to="/styles" className="btn btn-outline" style={{ textDecoration: 'none' }}>Try on a style</Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginTop: '4rem' }}>
        <div className="card">
          <h3 style={{ color: 'var(--amber)' }}>01</h3>
          <h3>Live wait times</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>See exactly how long the queue is at each shop, updated as chairs turn over.</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--amber)' }}>02</h3>
          <h3>Upfront pricing</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Every style is priced per shop before you book — no surprises in the chair.</p>
        </div>
        <div className="card">
          <h3 style={{ color: 'var(--amber)' }}>03</h3>
          <h3>Try before you cut</h3>
          <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Preview a style on your own face in real time with your camera.</p>
        </div>
      </div>
    </div>
  )
}
