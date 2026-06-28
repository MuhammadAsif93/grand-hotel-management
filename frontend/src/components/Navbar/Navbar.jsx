import { useAuth } from '../../hooks/useAuth.js'
import { useNavigate } from 'react-router-dom'

export default function Navbar({ title }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const initials = (user?.name || 'A').split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

  return (
    <header className="topbar">
      <h1>{title}</h1>
      <div className="topbar-right">
        <div className="avatar-chip">
          <span className="avatar-dot">{initials}</span>
          {user?.name || 'Guest'}
        </div>
        <button className="logout-btn" onClick={handleLogout}>Log out</button>
      </div>
    </header>
  )
}
