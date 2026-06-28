import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../../utils/constants.js'
import '../../assets/styles/sidebr.css'

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="key-tag"></span>
        <h2>Grand<br />Hotel</h2>
      </div>
      <nav className="sidebar-nav">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 'sidebar-link' + (isActive ? ' active' : '')}
          >
            <>
  <img src={link.icon} alt={link.label} className="sidebar-icon" />
  <span>{link.label}</span>
</>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-foot">v1.0 · SQLite mock data</div>
    </aside>
  )
}
