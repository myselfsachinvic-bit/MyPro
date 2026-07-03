import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'CUSTOMER' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const user = await register(form)
      navigate(user.role === 'SHOP_OWNER' ? '/owner' : '/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not sign up')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container" style={{ maxWidth: 420, paddingTop: '4rem' }}>
      <h2>Create an account</h2>

      <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem' }}>
        {['CUSTOMER', 'SHOP_OWNER'].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setForm({ ...form, role: r })}
            className={form.role === r ? 'btn btn-primary' : 'btn btn-outline'}
            style={{ flex: 1 }}
          >
            {r === 'CUSTOMER' ? "I'm getting a cut" : 'I run a shop'}
          </button>
        ))}
      </div>

      <form onSubmit={submit} style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
        <div>
          <label>Full name</label>
          <input value={form.name} onChange={update('name')} required />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={form.email} onChange={update('email')} required />
        </div>
        <div>
          <label>Phone</label>
          <input value={form.phone} onChange={update('phone')} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={form.password} onChange={update('password')} required />
        </div>
        {error && <p style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Creating account…' : 'Sign up'}</button>
      </form>

      <p style={{ color: 'var(--muted)', marginTop: '1rem', fontSize: '0.9rem' }}>
        Already have an account? <Link to="/login" style={{ color: 'var(--amber)' }}>Log in</Link>
      </p>
    </div>
  )
}
