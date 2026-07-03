import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header style={{ borderBottom: '1px solid var(--line)', background: 'var(--charcoal)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.5rem' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h2 style={{ color: 'var(--paper)' }}>
            Snip<span style={{ color: 'var(--amber)' }}>Queue</span>
          </h2>
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <Link to="/styles" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Styles</Link>
          <Link to="/shops" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Find a shop</Link>

          {user ? (
            <>
              {user.role === 'SHOP_OWNER' ? (
                <Link to="/owner" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Dashboard</Link>
              ) : (
                <Link to="/appointments" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>My appointments</Link>
              )}
              <button
                className="btn btn-outline"
                onClick={() => { logout(); navigate('/') }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ textDecoration: 'none', fontSize: '0.9rem' }}>Log in</Link>
              <Link to="/register" className="btn btn-primary" style={{ textDecoration: 'none' }}>Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
