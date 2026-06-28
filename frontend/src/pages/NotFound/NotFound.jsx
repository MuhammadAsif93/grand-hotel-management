import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="empty-state" style={{ padding: '80px 0' }}>
      <h2 style={{ fontSize: 28, marginBottom: 8 }}>404 — Room not found</h2>
      <p>That page doesn't exist. Head back to the dashboard.</p>
      <Link to="/" className="btn btn-gold" style={{ marginTop: 16, display: 'inline-flex' }}>Go to Dashboard</Link>
    </div>
  )
}
